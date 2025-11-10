// lib/getCurrentUser.ts
import { cookies } from "next/headers";
import { verifyToken } from "./jwt";
import fs from "fs";
import path from "path";

export async function getCurrentUser() {
  const token = (await cookies()).get("token")?.value;
  if (!token) return null;

  const decoded = verifyToken(token) as { id: number; email: string } | null;

  if (!decoded) return null;

  const usersPath = path.join(process.cwd(), "data/users.json");
  const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));

  const loggedInUser = users.find((u: { id: number }) => +u.id === decoded.id);

  return loggedInUser
    ? {
        name: loggedInUser.name as string,
        email: loggedInUser.email as string,
        id: loggedInUser.id as number,
      }
    : null;
}
