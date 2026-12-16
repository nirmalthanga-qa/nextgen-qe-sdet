import type { SeedTrack } from "./types";

export const track04MobileMobilewright: SeedTrack = {
  slug: "mobile-testing-mobilewright",
  title: "Mobile Automation: Mobilewright",
  description:
    "Complete 8-chapter Mobilewright syllabus plus dedicated Dockerization & GitHub Actions CI/CD: Driverless mobilecli Architecture, Accessibility Locators, Unified Device API, Hybrid WebViews, POM & Fixtures, Inspector/Codegen, Scaling & Cloud Farms, Mobilewright MCP, and Docker/CI.",
  orderIndex: 4,
  isPublished: true,
  lessons: [
    {
      slug: "mw-ch1-core-architecture-and-setup",
      title: "1. Core Architecture & Setup (Basics)",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Driverless Architecture (\`mobilecli\`)
- Unlike Appium, Mobilewright communicates directly with iOS and Android devices through a bundled **\`mobilecli\`** binary — eliminating Appium servers, platform-specific drivers, and capabilities JSON.

### Core Fixtures (\`screen\` & \`device\`) & Diagnostics
- Extending Playwright Test via \`@mobilewright/test\`, every test receives **\`screen\`** (UI element interaction) and **\`device\`** (OS/hardware control).
- **Toolchain:** Node.js, Xcode + iOS Simulators (macOS), JDK + Android SDK/ADB/Emulators; validate setup with **\`npx mobilewright doctor\`**.
- **Configuration (\`mobilewright.config.ts\`):** Bootstrap via \`npm init mobilewright@latest\` and configure \`platform\` (\`ios | android\`), \`bundleId\`, \`deviceName\`, \`installApps\`, \`timeout\`, \`retries\`, and \`reporter\`.
- **App Framework Support:** Automates UIKit, SwiftUI, Jetpack Compose, Android Views, React Native, Expo, .NET MAUI, Capacitor/Cordova, and NativeScript natively (note: Flutter's custom canvas rendering has current gaps).`,
      codeSnippet: `// mobilewright.config.ts
import { defineConfig } from "@mobilewright/test";

export default defineConfig({
  testDir: "./mobile-tests",
  timeout: 45_000,
  retries: process.env.CI ? 2 : 0,
  projects: [
    {
      name: "ios-simulator",
      use: { platform: "ios", deviceName: "iPhone 16", bundleId: "com.nextgenqe.app" },
    },
    {
      name: "android-emulator",
      use: { platform: "android", deviceName: "Pixel_8_API_35", bundleId: "com.nextgenqe.app" },
    },
  ],
});`,
    },
    {
      slug: "mw-ch2-locators-autowaiting-and-assertions",
      title: "2. Locators, Auto-Waiting & Assertions (Basics to Intermediate)",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Accessibility-First Semantic Locators
Query the native iOS/Android accessibility tree with Playwright-style locators instead of brittle XPaths or pixel coordinates:
- \`screen.getByRole()\`, \`screen.getByLabel()\`, \`screen.getByText()\`, \`screen.getByTestId()\`, and \`screen.getByType()\`.
- **Chainable Locators:** Compose and narrow elements cleanly across nested native containers.

### Auto-Waiting & Retrying Assertions
- Every action automatically waits until the target is **visible, enabled, and stable** — eliminating manual sleeps.
- Web-first style retrying assertions: \`await expect(screen.getByText("Welcome")).toBeVisible()\` and \`.toBeEnabled()\`.`,
      codeSnippet: `import { test, expect } from "@mobilewright/test";

test("signs in using accessibility-first locators", async ({ screen }) => {
  await screen.getByLabel("Email").fill("learner@nextgenqe.dev");
  await screen.getByLabel("Password").fill("Learner123!");
  await screen.getByRole("button", { name: "Sign In" }).tap();
  await expect(screen.getByText("Learning Roadmap")).toBeVisible();
});`,
    },
    {
      slug: "mw-ch3-device-control-and-mobile-interactions",
      title: "3. Device Control & Mobile Interactions (Intermediate)",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Mobile Actions & Unified \`device\` API
Control both iOS and Android through one cross-platform TypeScript API:
- **Mobile Actions:** \`.tap()\`, text input, and hardware/system navigation (Home, Back).
- **Deep Links:** \`await device.goto("myapp://settings")\`.
- **App Lifecycle & Locales:** \`await device.launchApp("com.example.app", { locales: ["fr-FR"] })\`.
- **Geolocation & Orientation:** Mock GPS coordinates (\`device.setGeolocation()\`) and rotate device orientation.
- **System Dialogs:** Handle native OS alerts and runtime permission prompts cleanly.`,
      codeSnippet: `import { test, expect } from "@mobilewright/test";

test("verifies deep link, locale, and mocked geolocation", async ({ screen, device }) => {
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
      contentMd: `### Playwright-Compatible WebView Switching
Modern mobile apps frequently embed web checkout, OAuth, or Capacitor/Ionic/Cordova screens inside native shells:
- Step seamlessly into an embedded WKWebView / Android WebView via **\`const page = await screen.getByWebView().page()\`**.
- **Unified Web + Native Flows:** Use standard Playwright web APIs (\`page.getByRole("button").click()\`) inside the WebView without switching frameworks or test runners!`,
      codeSnippet: `import { test, expect } from "@mobilewright/test";

test("completes checkout across native screen and embedded WebView", async ({ screen }) => {
  await screen.getByRole("button", { name: "Proceed to Checkout" }).tap();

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
      contentMd: `### Page Object Model (Screen Objects) & Custom Fixtures
- Separate screen locators and business flows from test specs using \`Screen\` and \`Locator\` types from \`@mobilewright/core\`.
- Extend \`@mobilewright/test\` fixtures for reusable app installation, pre-authenticated app states, and externalized JSON/CSV data-driven test suites.`,
      codeSnippet: `import type { Screen, Locator } from "@mobilewright/core";
import { test as base } from "@mobilewright/test";

export class LoginScreen {
  readonly signInBtn: Locator;
  constructor(private readonly screen: Screen) {
    this.signInBtn = screen.getByRole("button", { name: "Sign In" });
  }
  async login(email: string, password: string) {
    await this.screen.getByLabel("Email").fill(email);
    await this.screen.getByLabel("Password").fill(password);
    await this.signInBtn.tap();
  }
}

export const test = base.extend<{ loginScreen: LoginScreen }>({
  loginScreen: async ({ screen }, use) => {
    await use(new LoginScreen(screen));
  },
});`,
    },
    {
      slug: "mw-ch6-debugging-inspection-and-reporting",
      title: "6. Debugging, Inspection & Reporting (Advanced)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### Mobilewright Inspector & Codegen
- **Live Inspector (\`npx mobilewright inspect\`):** Opens a browser UI to browse the native view tree, view live screenshots, and copy ranked semantic locators.
- **Interactive Codegen (\`npx mobilewright codegen\`):** Records taps, text input, one-click assertions, Home/Back presses, deep links, and GPS coordinates into runnable TypeScript tests.

### Reporters & Failure Artifacts
- Built-in HTML (\`npx mobilewright show-report\`), JSON, JUnit, and Allure reporters paired with \`screenshot: "only-on-failure"\` and \`video: "retain-on-failure"\`.`,
      codeSnippet: `# Launch live native tree inspector or interactive test recorder
npx mobilewright inspect
npx mobilewright codegen
npx mobilewright show-report`,
    },
    {
      slug: "mw-ch7-scaling-cicd-and-cloud-execution",
      title: "7. Scaling, CI/CD & Cloud Execution (Advanced)",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### Parallelism, Retries, Sharding & Real Device Clouds
- Scale execution with concurrent workers (\`--workers\`), automatic retries (\`--retries\`), and sharded CI runs merged via **\`npx mobilewright merge-reports\`**.
- **Real Device Clouds:** Run the exact same Mobilewright TypeScript suite on real physical devices via Mobile Next Cloud, BrowserStack, Sauce Labs, TestingBot, or TestMu AI.`,
      codeSnippet: `# Parallel sharded execution + merged blob report
npx mobilewright test --workers=4 --retries=2 --shard=1/2 --reporter=blob
npx mobilewright merge-reports --reporter=html ./blob-report`,
    },
    {
      slug: "mw-ch8-ai-and-agentic-workflows",
      title: "8. AI & Agentic Workflows (Modern Mobilewright)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Accessibility-Tree-First Automation & Mobilewright MCP
- **Lower-Token, Deterministic Exploration:** Exposes structured native roles and labels directly from the device instead of relying on slow vision models or brittle pixel coordinates.
- **Mobilewright MCP & Agent CLI:** Connect AI coding agents (Claude Code, Cursor, Copilot) over MCP to simulators, emulators, or cloud devices so exploration outputs standard, commit-ready Mobilewright TypeScript code for CI.`,
      codeSnippet: `# Run Mobilewright MCP server for AI coding agents
npx @mobilewright/mcp --platform=ios --device="iPhone 16"`,
    },
    {
      slug: "mobilewright-docker-and-github-actions-cicd",
      title: "Docker & CI/CD · Dockerized Android Emulator + GitHub Actions Pipeline for Mobilewright",
      orderIndex: 9,
      isPublished: true,
      contentMd: `### Separate Dockerization & GitHub Actions Pipeline for Mobilewright
- **Android (Linux Docker + KVM):** Run containerized Android Emulators alongside a deterministic Node.js + ADB Mobilewright runner container using Docker Compose (\`/dev/kvm\` hardware acceleration).
- **iOS (macOS GitHub Actions Runners):** Xcode Simulators require macOS (\`macos-15\`) and run natively alongside Linux Docker Android jobs.
- **Unified Quality Gate:** Upload blob reports and failure screenshots/videos with \`if: always()\`, then merge Android + iOS reports into one PR HTML artifact.`,
      codeSnippet: `# Dockerfile.mobilewright
FROM node:22-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends android-tools-adb curl \\
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["sh", "-c", "adb connect \${ANDROID_ADB_HOST:-android-emulator:5555} && adb wait-for-device && npx mobilewright test --project=android-emulator --reporter=blob"]`,
      quiz: {
        title: "Mobile Automation (Mobilewright) Mastery Check",
        questions: [
          {
            question: "How does Mobilewright eliminate the Appium server and capabilities JSON?",
            options: [
              "By communicating directly with iOS and Android devices through a bundled `mobilecli` binary",
              "By only running tests in Chrome DevTools responsive mode",
              "By requiring Java and Selenium Grid",
              "By taking pixel screenshots for every click",
            ],
            correctIndex: 0,
            explanation:
              "Mobilewright uses its bundled driverless `mobilecli` binary directly against native OS tooling.",
          },
          {
            question: "How do you automate an embedded WebView inside a hybrid Mobilewright test?",
            options: [
              "Switch to a separate Selenium project",
              "Call `const page = await screen.getByWebView().page()` and use standard Playwright web APIs",
              "Use `device.setGeolocation()`",
              "Disable accessibility labels",
            ],
            correctIndex: 1,
            explanation:
              "`screen.getByWebView().page()` returns a Playwright-compatible `Page` inside the same test runner.",
          },
          {
            question: "Why do Mobilewright CI pipelines pair Linux Docker containers with `macos-15` runners?",
            options: [
              "Android Emulators run in KVM-accelerated Linux Docker containers while Xcode iOS Simulators require macOS",
              "Node.js only runs on macOS",
              "Docker does not support TypeScript",
              "GitHub Actions does not support Linux",
            ],
            correctIndex: 0,
            explanation:
              "Linux Docker handles fast Android Emulator runs while macOS runners execute Apple Xcode iOS Simulators.",
          },
        ],
      },
    },
  ],
};
