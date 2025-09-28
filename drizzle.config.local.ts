import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./db/schema.ts",
  dialect: "sqlite",
  dbCredentials: {
    url: " .wrangler/state/v3/d1/miniflare-D1DatabaseObject/8f3eb5699f6f7d56fc3d3faf6e8aa2bd9e5f9f3a4831b6616e60d8548202ba2b.sqlite",
  }
});
