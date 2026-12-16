import type { SeedTrack } from "./types";

export const track04MobileMobilewright: SeedTrack = {
  slug: "mobile-testing-mobilewright",
  title: "Mobile Automation: Mobilewright",
  description:
    "Complete 8-chapter Mobilewright syllabus + dedicated Dockerization & GitHub Actions CI/CD section, with 4–5 practical examples in every chapter.",
  orderIndex: 4,
  isPublished: true,
  lessons: [
    {
      slug: "mw-ch1-core-architecture-and-setup",
      title: "1. Core Architecture & Setup (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Driverless Architecture (\`mobilecli\`), Fixtures & Config
- Mobilewright speaks directly to iOS and Android via a bundled \`mobilecli\` binary — eliminating Appium servers and capabilities JSON.
- Tests receive \`screen\` (UI interaction) and \`device\` (OS/hardware control) via \`@mobilewright/test\`.
- Supports UIKit, SwiftUI, Jetpack Compose, Android Views, React Native, Expo, .NET MAUI, Capacitor/Cordova, and NativeScript natively.

### Practical Examples (4 Setup & Diagnostics Patterns)
1. **Example 1 — Bootstrapping a Project:** \`npm init mobilewright@latest\`.
2. **Example 2 — Validating Xcode + Android SDK + ADB:** \`npx mobilewright doctor\`.
3. **Example 3 — Dual iOS + Android \`mobilewright.config.ts\`:** Configure both projects in one TypeScript file.
4. **Example 4 — Installing Pre-Built \`.app\` / \`.apk\` Artifacts via \`installApps\`.**`,
      codeSnippet: `// mobilewright.config.ts
import { defineConfig } from "@mobilewright/test";

export default defineConfig({
  testDir: "./mobile-tests",
  timeout: 45_000,
  retries: process.env.CI ? 2 : 0,
  projects: [
    { name: "ios-simulator", use: { platform: "ios", deviceName: "iPhone 16", bundleId: "com.nextgenqe.app" } },
    { name: "android-emulator", use: { platform: "android", deviceName: "Pixel_8_API_35", bundleId: "com.nextgenqe.app" } },
  ],
});`,
    },
    {
      slug: "mw-ch2-locators-autowaiting-and-assertions",
      title: "2. Locators, Auto-Waiting & Assertions (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Accessibility-First Semantic Locators & Auto-Waiting
Query the native accessibility tree using \`screen.getByRole()\`, \`getByLabel()\`, \`getByText()\`, \`getByTestId()\`, and \`getByType()\`. Every action auto-waits for visible, enabled, and stable state.

### Practical Examples (4 Mobile Locator & Assertion Patterns)
1. **Example 1 — Semantic Login Form (\`getByLabel\` + \`getByRole\`).**
2. **Example 2 — Chaining Locators Inside a Card Container.**
3. **Example 3 — Retrying Visibility & Enabled Assertions (\`toBeVisible\`, \`toBeEnabled\`).**
4. **Example 4 — Cross-Platform Fallback Using \`getByTestId()\` for Icon-Only Buttons.**`,
      codeSnippet: `import { test, expect } from "@mobilewright/test";

test("uses semantic accessibility locators & retrying assertions", async ({ screen }) => {
  await screen.getByLabel("Email").fill("learner@nextgenqe.dev");
  await screen.getByLabel("Password").fill("Learner123!");
  const btn = screen.getByRole("button", { name: "Sign In" });
  await expect(btn).toBeEnabled();
  await btn.tap();
  await expect(screen.getByText("Learning Roadmap")).toBeVisible();
});`,
    },
    {
      slug: "mw-ch3-device-control-and-mobile-interactions",
      title: "3. Device Control & Mobile Interactions (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Unified Cross-Platform \`device\` API
Control iOS and Android with one identical API for taps, text entry, hardware buttons (Home/Back), deep links, locales, geolocation, orientation, and OS permission prompts.

### Practical Examples (5 Device Control Patterns)
1. **Example 1 — Deep Linking Straight to a Screen (\`device.goto("myapp://settings")\`).**
2. **Example 2 — Launching App with French Locale (\`locales: ["fr-FR"]\`).**
3. **Example 3 — Mocking GPS Coordinates (\`device.setGeolocation\`).**
4. **Example 4 — Backgrounding & Relaunching App State.**
5. **Example 5 — Accepting Native OS Permission Dialogs.**`,
      codeSnippet: `import { test, expect } from "@mobilewright/test";

test("controls deep link, locale, geolocation & lifecycle", async ({ screen, device }) => {
  await device.setGeolocation({ latitude: 13.0827, longitude: 80.2707 });
  await device.launchApp("com.nextgenqe.app", { locales: ["fr-FR"] });
  await device.goto("myapp://settings");
  await expect(screen.getByText("Paramètres")).toBeVisible();
});`,
    },
    {
      slug: "mw-ch4-hybrid-apps-and-webviews",
      title: "4. Hybrid Apps & WebViews (Intermediate to Advanced)",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Seamless Native ↔ WebView Switching
Step into embedded WKWebView / Android WebView (Capacitor, Ionic, Cordova, OAuth/Checkout) via \`await screen.getByWebView().page()\` and reuse standard Playwright web locators without changing runners.

### Practical Examples (4 Hybrid Flow Patterns)
1. **Example 1 — Native Button Tap → Embedded WebView Checkout.**
2. **Example 2 — Standard Playwright \`page.getByRole()\` Inside WKWebView.**
3. **Example 3 — Returning to Native \`screen\` After WebView Confirmation.**
4. **Example 4 — Intercepting WebView API Calls via \`webPage.route()\`.**`,
      codeSnippet: `import { test, expect } from "@mobilewright/test";

test("runs unified native + WebView checkout flow", async ({ screen }) => {
  await screen.getByRole("button", { name: "Checkout" }).tap();
  const webPage = await screen.getByWebView().page();
  await webPage.getByRole("button", { name: "Pay Now" }).click();
  await expect(webPage.getByText("Order Confirmed")).toBeVisible();
});`,
    },
    {
      slug: "mw-ch5-framework-architecture-and-fixtures",
      title: "5. Framework Architecture & Fixtures (Advanced)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Screen Object Model (POM) & Custom \`@mobilewright/test\` Fixtures
Structure reusable Screen Objects using \`Screen\` and \`Locator\` types from \`@mobilewright/core\` and inject them through custom fixtures.

### Practical Examples (4 Architecture Patterns)
1. **Example 1 — Encapsulated \`LoginScreen\` with \`private readonly\` Locators.**
2. **Example 2 — Custom \`test.extend\` Fixture Injecting \`loginScreen\`.**
3. **Example 3 — Pre-Authenticated App Fixture Launching Logged-In State.**
4. **Example 4 — Data-Driven Multi-User Spec from External JSON.**`,
      codeSnippet: `import type { Screen, Locator } from "@mobilewright/core";
import { test as base } from "@mobilewright/test";

export class LoginScreen {
  private readonly signInBtn: Locator;
  constructor(private readonly screen: Screen) {
    this.signInBtn = screen.getByRole("button", { name: "Sign In" });
  }
  async login(email: string, pass: string) {
    await this.screen.getByLabel("Email").fill(email);
    await this.screen.getByLabel("Password").fill(pass);
    await this.signInBtn.tap();
  }
}
export const test = base.extend<{ loginScreen: LoginScreen }>({
  loginScreen: async ({ screen }, use) => { await use(new LoginScreen(screen)); },
});`,
    },
    {
      slug: "mw-ch6-debugging-inspection-and-reporting",
      title: "6. Debugging, Inspection & Reporting (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Live Inspector, Interactive Codegen & Failure Artifacts
- **\`npx mobilewright inspect\`:** Browse native view trees, screenshots, and ranked semantic locators live in your browser.
- **\`npx mobilewright codegen\`:** Record taps, text input, assertions, Home/Back presses, deep links, and GPS updates straight into TypeScript.
- **Reporters:** HTML (\`show-report\`), JSON, JUnit, Allure + \`screenshot: "only-on-failure"\` and \`video: "retain-on-failure"\`.

### Practical Examples (4 Debugging & Reporting Workflows)
1. **Example 1 — Inspecting Native View Hierarchy via \`npx mobilewright inspect\`.**
2. **Example 2 — Recording a Smoke Flow with \`npx mobilewright codegen\`.**
3. **Example 3 — Enabling Failure Videos & Screenshots in Config.**
4. **Example 4 — Exporting JUnit XML + HTML Reports for CI.**`,
      codeSnippet: `npx mobilewright inspect
npx mobilewright codegen
npx mobilewright test --reporter=html,junit
npx mobilewright show-report`,
    },
    {
      slug: "mw-ch7-scaling-cicd-and-cloud-execution",
      title: "7. Scaling, CI/CD & Cloud Execution (Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Parallelism, Sharding & Real Device Clouds
Scale tests locally with \`--workers\`, automatically retry flakes with \`--retries\`, shard across CI machines with \`--shard\`, merge reports via \`npx mobilewright merge-reports\`, and run on real physical devices via Mobile Next Cloud, BrowserStack, Sauce Labs, TestingBot, or TestMu AI.

### Practical Examples (4 Scaling Patterns)
1. **Example 1 — Local Multi-Worker Run (\`--workers=4 --retries=2\`).**
2. **Example 2 — Sharded Blob Reports + \`npx mobilewright merge-reports\`.**
3. **Example 3 — PR Fast Smoke (1 iOS Sim + 1 Android Emu) vs. Nightly Real-Device Matrix.**
4. **Example 4 — Routing to Real Device Cloud via Environment Config.**`,
      codeSnippet: `npx mobilewright test --workers=4 --retries=2 --shard=1/2 --reporter=blob
npx mobilewright test --workers=4 --retries=2 --shard=2/2 --reporter=blob
npx mobilewright merge-reports --reporter=html ./blob-report`,
    },
    {
      slug: "mw-ch8-ai-and-agentic-workflows",
      title: "8. AI & Agentic Workflows (Modern Mobilewright)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Accessibility-Tree-First Automation & Mobilewright MCP
Expose structured native roles and labels directly from devices instead of burning vision-model tokens on blurry screenshots — connecting Claude Code, Cursor, or Copilot over MCP to emit commit-ready Mobilewright TypeScript code.

### Practical Examples (4 Mobile AI Patterns)
1. **Example 1 — Starting Mobilewright MCP Against an iOS Simulator.**
2. **Example 2 — Grounded Prompt Generating a Screen Object from Native Tree.**
3. **Example 3 — Unifying Web (Playwright MCP) + Mobile (Mobilewright MCP) in One Repo.**
4. **Example 4 — Auditing AI-Generated Mobile Specs Before CI Merge.**`,
      codeSnippet: `npx @mobilewright/mcp --platform=ios --device="iPhone 16"`,
    },
    {
      slug: "mobilewright-docker-and-github-actions-cicd",
      title: "Docker & CI/CD · Dockerized Android Emulator + GitHub Actions Pipeline for Mobilewright",
      orderIndex: 9,
      isPublished: true,
      contentMd: `### Dedicated Dockerization & GitHub Actions Pipeline for Mobilewright
- **Android (Linux Docker + KVM):** Containerize Android Emulator + ADB Mobilewright runner via Docker Compose with \`/dev/kvm\`.
- **iOS (macOS GitHub Actions):** Xcode Simulators run natively on \`macos-15\` runners alongside Linux Docker Android jobs.

### Practical Examples (4 Mobile Docker & CI Patterns)
1. **Example 1 — Deterministic \`Dockerfile.mobilewright\` (Node 22 + ADB).**
2. **Example 2 — \`docker-compose.mobile.yml\` Wiring Android Emulator + Runner.**
3. **Example 3 — Parallel GitHub Actions Jobs (\`ubuntu-latest\` Docker Android + \`macos-15\` iOS).**
4. **Example 4 — Uploading Failure Videos & Merging Android + iOS Blob Reports.**`,
      codeSnippet: `# Dockerfile.mobilewright
FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends android-tools-adb curl \\
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["sh", "-c", "adb connect \${ANDROID_ADB_HOST:-android-emulator:5555} && adb wait-for-device && npx mobilewright test --project=android-emulator --reporter=blob"]`,
    },
  ],
};
