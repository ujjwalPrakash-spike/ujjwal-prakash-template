// Build a public site with local CMS tooling, or a TinaCloud admin using supplied credentials.
import { spawnSync, execFileSync } from "node:child_process";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const hasClient = Boolean(process.env.NEXT_PUBLIC_TINA_CLIENT_ID);
const hasToken = Boolean(process.env.TINA_TOKEN);

if (hasClient !== hasToken) {
  console.error("Set both NEXT_PUBLIC_TINA_CLIENT_ID and TINA_TOKEN for a hosted CMS, or neither for a local build.");
  process.exit(1);
}

if (!process.env.NEXT_PUBLIC_TINA_BRANCH && !process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF && !process.env.HEAD) {
  try {
    process.env.NEXT_PUBLIC_TINA_BRANCH = execFileSync("git", ["branch", "--show-current"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || "main";
  } catch {
    process.env.NEXT_PUBLIC_TINA_BRANCH = "main";
  }
}

const run = (program, args) => {
  const result = spawnSync(program, args, { stdio: "inherit", shell: process.platform === "win32" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
};

if (hasClient) {
  run("tinacms", ["build", "--content=local", "--skip-cloud-checks", "--noTelemetry"]);
} else {
  console.log("No TinaCloud credentials configured. Building a local-only admin (use npm run dev for editing).");
  run("tinacms", ["build", "--local", "--skip-cloud-checks", "--noTelemetry"]);
}
run("next", ["build"]);
