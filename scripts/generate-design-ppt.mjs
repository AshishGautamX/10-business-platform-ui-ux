import { spawn } from "node:child_process";
import { access, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";
import { chromium } from "playwright-core";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const outputDir = path.join(projectRoot, "exports");
const tempDir = path.join(projectRoot, ".tmp", "design-ppt-screens");
const outputFile = path.join(outputDir, "Pace-Design-Pages.pptx");

const host = "127.0.0.1";
const port = Number(process.env.PPTGEN_PORT ?? 4173);
const baseUrl = `http://${host}:${port}`;
const viewport = { width: 1920, height: 1080 };

const routes = [
  { path: "/onboarding/welcome", title: "Onboarding Welcome" },
  { path: "/onboarding/features", title: "Onboarding Features" },
  { path: "/onboarding/persona", title: "Onboarding Persona" },
  { path: "/onboarding/setup", title: "Onboarding Setup" },
  { path: "/home", title: "Home" },
  { path: "/transactions", title: "Transactions" },
  { path: "/goals", title: "Goals" },
  { path: "/missions", title: "Missions" },
  { path: "/insights", title: "Insights" },
  { path: "/profile", title: "Profile" },
];

const browserCandidates = [
  process.env.PPTGEN_BROWSER_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium-browser",
  "/usr/bin/chromium",
].filter(Boolean);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function findBrowserExecutable() {
  for (const candidate of browserCandidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Continue checking other candidates.
    }
  }

  throw new Error(
    "No Chrome/Edge executable found. Set PPTGEN_BROWSER_PATH to your browser executable path.",
  );
}

function startDevServer() {
  const viteCliPath = path.join(projectRoot, "node_modules", "vite", "bin", "vite.js");
  return spawn(
    process.execPath,
    [viteCliPath, "--host", host, "--port", String(port), "--strictPort"],
    {
      cwd: projectRoot,
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
}

async function waitForServer(url, timeoutMs = 60000) {
  const deadline = Date.now() + timeoutMs;
  let lastError = null;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(url, { method: "GET" });
      if (response.ok) {
        return;
      }
      lastError = new Error(`Server responded with status ${response.status}`);
    } catch (error) {
      lastError = error;
    }

    await sleep(500);
  }

  const details = lastError instanceof Error ? lastError.message : "unknown error";
  throw new Error(`Timed out waiting for ${url}. Last error: ${details}`);
}

async function stopDevServer(devServer) {
  if (!devServer || devServer.killed) {
    return;
  }

  if (process.platform === "win32") {
    await new Promise((resolve) => {
      const killer = spawn("taskkill", ["/pid", String(devServer.pid), "/t", "/f"], {
        stdio: "ignore",
      });
      killer.once("close", () => resolve());
      killer.once("error", () => resolve());
    });
    return;
  }

  await new Promise((resolve) => {
    let settled = false;
    const settle = () => {
      if (settled) {
        return;
      }
      settled = true;
      resolve();
    };

    devServer.once("close", settle);
    devServer.kill("SIGTERM");

    setTimeout(() => {
      if (!devServer.killed) {
        devServer.kill("SIGKILL");
      }
      settle();
    }, 5000);
  });
}

async function captureScreenshots(browserExecutablePath) {
  const browser = await chromium.launch({
    headless: true,
    executablePath: browserExecutablePath,
    args: ["--disable-gpu"],
  });

  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();
  const captures = [];

  for (let i = 0; i < routes.length; i += 1) {
    const route = routes[i];
    const routeUrl = `${baseUrl}${route.path}`;
    const fileName = `${String(i + 1).padStart(2, "0")}-${slugify(route.title)}.png`;
    const screenshotPath = path.join(tempDir, fileName);

    await page.goto(routeUrl, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: screenshotPath, fullPage: false });

    captures.push({ ...route, screenshotPath });
    console.log(`Captured ${route.title}: ${route.path}`);
  }

  await context.close();
  await browser.close();
  return captures;
}

async function generatePpt(captures) {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "Pace";
  pptx.company = "Pace";
  pptx.subject = "Pace UI Design Pages";
  pptx.title = "Pace Design Pages";

  for (const capture of captures) {
    const slide = pptx.addSlide();
    slide.addImage({
      path: capture.screenshotPath,
      x: 0,
      y: 0,
      w: 13.333,
      h: 7.5,
    });
  }

  await pptx.writeFile({ fileName: outputFile });
}

async function main() {
  let devServer;
  const onServerOutput = (chunk) => {
    const text = chunk.toString().trim();
    if (text) {
      console.log(`[vite] ${text}`);
    }
  };

  try {
    await rm(tempDir, { recursive: true, force: true });
    await mkdir(tempDir, { recursive: true });
    await mkdir(outputDir, { recursive: true });

    devServer = startDevServer();
    devServer.stdout.on("data", onServerOutput);
    devServer.stderr.on("data", onServerOutput);

    await waitForServer(baseUrl, 90000);
    console.log(`Vite server ready at ${baseUrl}`);

    const browserExecutablePath = await findBrowserExecutable();
    console.log(`Using browser: ${browserExecutablePath}`);

    const captures = await captureScreenshots(browserExecutablePath);
    await generatePpt(captures);

    console.log(`PPT generated: ${outputFile}`);
  } finally {
    await stopDevServer(devServer);
    await rm(tempDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
