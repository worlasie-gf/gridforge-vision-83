import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

await copyFile("dist/index.html", "dist/404.html");
for (const route of [
  "how-it-works",
  "demo",
  "projects",
  "contact",
  "pge/connect",
  "pge/scope",
  "pge/oauth/callback",
  "privacy",
  "terms",
  "security",
]) {
  const directory = join("dist", route);
  await mkdir(directory, { recursive: true });
  await copyFile("dist/index.html", join(directory, "index.html"));
}