import { mkdtemp, rm } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";

export async function renderHomepage(root) {
  const outDir = await mkdtemp(path.join(root, ".homepage-build-"));
  try {
    await build({
      root,
      configFile: false,
      publicDir: false,
      logLevel: "warn",
      plugins: [react()],
      build: {
        ssr: "scripts/homepage-entry.jsx",
        outDir,
        rollupOptions: { output: { entryFileNames: "[name].mjs" } },
      },
    });
    const entry = await import(pathToFileURL(path.join(outDir, "homepage-entry.mjs")).href);
    return entry.renderHomepage();
  } finally {
    await rm(outDir, { recursive: true, force: true });
  }
}
