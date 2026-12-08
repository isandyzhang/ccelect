import sitemap from "@astrojs/sitemap";
import editableRegions from "@cloudcannon/editable-regions/astro-integration";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

import mdx from "@astrojs/mdx";

import { siteFonts } from "./site-fonts.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  site: "https://www.ccelect.com.tw",
  fonts: siteFonts,
  i18n: {
    defaultLocale: "zh-tw",
    locales: ["zh-tw", "en", "ja"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: "auto",
  },
  devToolbar: {
    enabled: false,
  },
  server: {
    port: 4321,
  },
  image: {
    domains: [],
  },
  integrations: [
    {
      name: "builder-preview-dev-only",
      hooks: {
        "astro:config:setup": ({ command, injectRoute, updateConfig }) => {
          if (command === "dev" || process.env.DISABLE_COMPONENT_DOCS !== "true") {
            injectRoute({
              pattern: "/component-docs/component-builder",
              entrypoint: "./src/component-docs/pages/component-builder.astro",
            });
          }
          if (command === "dev") {
            injectRoute({
              pattern: "/component-docs/builder-preview",
              entrypoint: "./src/component-docs/pages/builder-preview.astro",
              prerender: false,
            });
            updateConfig({
              adapter: {
                name: "dev-only-server-preview",
                serverEntrypoint: "",
                supportedAstroFeatures: {
                  serverOutput: "stable",
                  staticOutput: "stable",
                  hybridOutput: "stable",
                  sharpImageService: "stable",
                },
              },
            });
          }
        },
      },
    },
    editableRegions(),
    icon({
      iconDir: path.resolve(__dirname, "src/icons"),
      svgoOptions: {
        plugins: [
          {
            name: "preset-default",
            params: {
              overrides: {
                cleanupIds: false,
              },
            },
          },
        ],
      },
    }),
    sitemap({
      filter: (page) => {
        if (/\/products\/exoweld(?:\/(?:[a-z]-series|all))?\/?$/.test(new URL(page).pathname)) {
          return false;
        }
        if (page.endsWith("/404") || page.endsWith("/404.html")) {
          return false;
        }
        if (page.includes("/component-docs")) {
          return false;
        }
        if (new URL(page).pathname.includes("/internal/")) {
          return false;
        }
        return true;
      },
    }),
    mdx(),
  ],
  vite: {
    // Vite 的正式建置設定放在同一處，避免重複 key 互相覆蓋。
    build: {
      minify: "esbuild",
      chunkSizeWarningLimit: 1024,
    },
    plugins: [
      {
        name: "suppress-node-externalized-warning",
        config() {
          return {
            build: {
              rollupOptions: {
                onwarn(warning, defaultHandler) {
                  if (
                    warning.message?.includes("externalized for browser compatibility") &&
                    warning.message?.includes("discoverVideoSources")
                  )
                    return;
                  defaultHandler(warning);
                },
              },
            },
          };
        },
        configResolved(config) {
          const originalWarn = config.logger.warn;

          config.logger.warn = (msg, options) => {
            if (
              typeof msg === "string" &&
              msg.includes("externalized for browser compatibility") &&
              msg.includes("discoverVideoSources")
            )
              return;
            originalWarn(msg, options);
          };
        },
      },
    ],
    css: {
      devSourcemap: true,
    },
    resolve: {
      alias: {
        "@components": path.resolve(__dirname, "src/components"),
        "@building-blocks": path.resolve(__dirname, "src/components/building-blocks"),
        "@core-elements": path.resolve(__dirname, "src/components/building-blocks/core-elements"),
        "@forms": path.resolve(__dirname, "src/components/building-blocks/forms"),
        "@wrappers": path.resolve(__dirname, "src/components/building-blocks/wrappers"),
        "@navigation": path.resolve(__dirname, "src/components/navigation"),
        "@page-sections": path.resolve(__dirname, "src/components/page-sections"),
        "@features": path.resolve(__dirname, "src/components/page-sections/features"),
        "@builders": path.resolve(__dirname, "src/components/page-sections/builders"),
        "@data": path.resolve(__dirname, "src/data"),
        "@content": path.resolve(__dirname, "src/content"),
        "@assets": path.resolve(__dirname, "src/assets"),
        "@component-docs": path.resolve(__dirname, "src/component-docs"),
        "@layouts": path.resolve(__dirname, "src/layouts"),
        "@component-utils": path.resolve(__dirname, "src/components/utils"),
        "@styles": path.resolve(__dirname, "src/styles"),
        "@i18n": path.resolve(__dirname, "src/i18n"),
      },
    },
  },
});
