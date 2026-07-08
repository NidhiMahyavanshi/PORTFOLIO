import { spawn } from "node:child_process";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const frontendPort = 5173;
const backendPort = 4002;
const frontendUrl = `http://localhost:${frontendPort}`;

const children = [];

const isPortInUse = (port, host = "127.0.0.1") =>
  new Promise((resolve) => {
    const socket = new net.Socket();

    socket.setTimeout(1000);

    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });

    const onFailure = () => {
      socket.destroy();
      resolve(false);
    };

    socket.once("error", onFailure);
    socket.once("timeout", onFailure);
    socket.connect(port, host);
  });

const waitForPort = async (port, retries = 30) => {
  for (let attempt = 0; attempt < retries; attempt += 1) {
    if (await isPortInUse(port)) {
      return true;
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  return false;
};

const openBrowser = (url) => {
  const command =
    process.platform === "win32"
      ? "cmd"
      : process.platform === "darwin"
        ? "open"
        : "xdg-open";
  const args =
    process.platform === "win32" ? ["/c", "start", "", url] : [url];

  const child = spawn(command, args, {
    detached: true,
    stdio: "ignore",
    shell: false,
  });

  child.unref();
};

const startProcess = (name, cwd, args) => {
  const child = spawn(npmCmd, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  child.on("exit", (code) => {
    if (code !== 0) {
      console.error(`${name} exited with code ${code}`);
      shutdown(code ?? 1);
    }
  });

  children.push(child);
};

const shutdown = (exitCode = 0) => {
  for (const child of children) {
    if (!child.killed) {
      child.kill();
    }
  }
  process.exit(exitCode);
};

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

console.log("🚀 Starting MERN Portfolio Application...");
console.log("");
console.log("📁 Project Structure:");
console.log("  🟦 frontend/  - React + Vite + Tailwind CSS");
console.log("  🟩 backend/   - Express + MongoDB");
console.log("");
console.log("🌐 URLs:");
console.log(`  Frontend: ${frontendUrl}`);
console.log(`  Backend:  http://localhost:${backendPort}`);
console.log("");
console.log("Starting both servers...\n");

const startServices = async () => {
  const backendRunning = await isPortInUse(backendPort);
  const frontendRunning = await isPortInUse(frontendPort);

  if (backendRunning) {
    console.log(
      `Backend already appears to be running on port ${backendPort}. Reusing existing process.`
    );
  } else {
    startProcess("backend", path.join(rootDir, "backend"), ["start"]);
  }

  if (frontendRunning) {
    console.log(
      `Frontend already appears to be running on port ${frontendPort}. Reusing existing process.`
    );
  } else {
    startProcess("frontend", path.join(rootDir, "frontend"), ["run", "dev:frontend"]);
  }

  if (backendRunning || frontendRunning) {
    console.log("");
  }

  if (await waitForPort(frontendPort)) {
    openBrowser(frontendUrl);
    console.log(`Opened frontend in browser: ${frontendUrl}`);
  } else {
    console.warn(`Frontend did not become ready on port ${frontendPort}.`);
  }
};

startServices().catch((error) => {
  console.error("Failed to start development services:", error);
  shutdown(1);
});
