import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const server = spawn(process.execPath, [
  require.resolve("next/dist/bin/next"), "dev", "--hostname", "127.0.0.1",
], { stdio: ["inherit", "pipe", "inherit"] });

let output = "";
let opening = false;

server.stdout.setEncoding("utf8");
server.stdout.on("data", (chunk) => {
  process.stdout.write(chunk);
  output = (output + chunk).slice(-8192);
  const status = output.replace(/\u001b\[[0-9;]*m/g, "");
  const url = status.match(/Local:\s*(http:\/\/(?:127\.0\.0\.1|localhost):\d+)\b/)?.[1];
  if (!opening && url && status.includes("Ready in")) {
    opening = true;
    const browser = spawn("cmd.exe", ["/d", "/c", "start", "", url], {
      stdio: "ignore",
      windowsHide: true,
    });
    browser.on("error", () => console.log(`Open ${url} in your browser.`));
    browser.on("exit", (code) => {
      console.log(code === 0 ? `Opened ${url} in your default browser.` : `Open ${url} in your browser.`);
    });
  }
});

server.on("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});

server.on("exit", (code) => { process.exitCode = code ?? 0; });
