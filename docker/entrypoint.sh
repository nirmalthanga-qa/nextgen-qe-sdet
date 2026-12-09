#!/bin/sh
set -e

echo "Starting NextGen QE & SDET container..."

if [ "${AUTO_MIGRATE:-true}" = "true" ]; then
  echo "Applying Prisma PostgreSQL migrations..."
  npx prisma migrate deploy
fi

if [ "${AUTO_SEED:-false}" = "true" ]; then
  echo "Seeding curriculum, Revision Hub, Interview Q&A & pgvector embeddings (idempotent)..."
  npx prisma db seed
fi

echo "Launching Next.js production server on 0.0.0.0:${PORT:-3000}..."
exec npx next start -H 0.0.0.0 -p "${PORT:-3000}"
