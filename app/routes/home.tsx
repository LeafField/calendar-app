import type { Route } from "./+types/home";
import { usersTable } from "../../db/schema";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ context }: Route.LoaderArgs) {
  const test = await context.db.select().from(usersTable).all();
  return { test };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { test } = loaderData;

  return (
    <div>
      {test.map((value) => (
        <div>{value.name}</div>
      ))}
    </div>
  );
}
