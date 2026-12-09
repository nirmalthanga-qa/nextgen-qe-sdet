# syntax=docker/dockerfile:1.7

# ==============================================================================
# Stage 1: Install dependencies with optimal Docker layer caching
# ==============================================================================
FROM node:24-slim AS deps
WORKDIR /app

COPY package.json package-lock.json ./
# Skip Playwright browser binary downloads inside the app image
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
RUN npm ci

# ==============================================================================
# Stage 2: Generate Prisma Client & build optimized Next.js production bundle
# ==============================================================================
FROM node:24-slim AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs prisma.config.ts ./
COPY prisma ./prisma
COPY src ./src
COPY docs/REVISION-GUIDE-SEED-SOURCE.md ./docs/REVISION-GUIDE-SEED-SOURCE.md

# Provide non-secret placeholder env values for build-time static analysis only
ENV NEXT_TELEMETRY_DISABLED=1
ENV DATABASE_URL="postgresql://build:build@localhost:5432/build_placeholder"
ENV JWT_SECRET="build-placeholder-secret-replace-at-runtime-32chars"

RUN npx prisma generate
RUN npm run build

# ==============================================================================
# Stage 3: Lean, hardened production runtime image (non-root user)
# ==============================================================================
FROM node:24-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Install OpenSSL for Prisma CLI & create unprivileged system user for container security
RUN apt-get update -y \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs

# Copy production build output, Prisma schema/migrations/seed, and runtime deps
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./package.json
COPY --from=builder --chown=nextjs:nodejs /app/tsconfig.json ./tsconfig.json
COPY --from=builder --chown=nextjs:nodejs /app/next.config.ts ./next.config.ts
COPY --from=builder --chown=nextjs:nodejs /app/prisma.config.ts ./prisma.config.ts
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nodejs /app/docs ./docs
COPY --chown=nextjs:nodejs n8n ./n8n
COPY --from=builder --chown=nextjs:nodejs /app/src/generated ./src/generated
COPY --from=builder --chown=nextjs:nodejs /app/src/lib ./src/lib
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=deps --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --chown=nextjs:nodejs docker/entrypoint.sh ./docker/entrypoint.sh

RUN chmod +x ./docker/entrypoint.sh

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=5s --start-period=25s --retries=5 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

ENTRYPOINT ["./docker/entrypoint.sh"]
