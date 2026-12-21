import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "c3807a0785783519c7b9c174ede659ef",
  worker: defineWorker({
    name: "verve-vector-official",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-21",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
