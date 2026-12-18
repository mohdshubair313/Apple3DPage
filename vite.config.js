import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { sentryVitePlugin } from "@sentry/vite-plugin";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The loader expects fixed filenames, so version the decoder directory as a unit.
const decoders = ["draco_decoder.wasm", "draco_wasm_wrapper.js", "draco_decoder.js"].map(name => ({
  name,
  source: readFileSync(new URL("./node_modules/three/examples/jsm/libs/draco/gltf/" + name, import.meta.url)),
}));
const digest = createHash("sha256");
for (const file of decoders) digest.update(file.source);
const folder = "draco/" + digest.digest("hex").slice(0, 12) + "/";

export default defineConfig({
  define: { __DRACO_PATH__: JSON.stringify("/" + folder) },
  plugins: [
    react(),
    {
      name: "local-draco",
      apply: "build",
      generateBundle() {
        for (const file of decoders) {
          this.emitFile({ type: "asset", fileName: folder + file.name, source: file.source });
        }
      },
    },
    process.env.SENTRY_AUTH_TOKEN && sentryVitePlugin({
      org: "jsm-kk",
      project: "javascript-react",
    }),
  ],
});
