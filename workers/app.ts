import { createRequestHandler } from "react-router";
import { drizzle, DrizzleD1Database } from "drizzle-orm/d1";

export interface Env {
  calendar_app: D1Database;
}

declare module "react-router" {
  export interface AppLoadContext {
    cloudflare: {
      env: Env;
      ctx: ExecutionContext;
    };
    db: DrizzleD1Database<Record<string, never>> & {
      $client: D1Database;
    };
  }
}

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE
);

export default {
  fetch(request, env, ctx) {
    const db = drizzle(env.calendar_app);
    return requestHandler(request, {
      cloudflare: { env, ctx },
      db,
    });
  },
} satisfies ExportedHandler<Env>;
