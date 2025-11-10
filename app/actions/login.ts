"use server";

import fs from "fs";
import path from "path";
import { cookies } from "next/headers";
import { comparePassword } from "@/lib/bcrypt";
import { createToken } from "@/lib/jwt";
import { LoginProps } from "@/modules/auth/@types";

const usersPath = path.join(process.cwd(), "data/users.json");

export async function loginUser(data: LoginProps) {
  const { email, password } = data;

  const users = JSON.parse(fs.readFileSync(usersPath, "utf8"));
  const user = users.find(
    (u: { email: string; password: string }) => u.email === email
  );

  if (!user || !comparePassword(password, user.password)) {
    return { success: false, error: "Invalid credentials" };
  }

  const token = createToken({ id: user.id, email: user.email });
  (await cookies()).set("token", token, { httpOnly: true, path: "/" });

  return { success: true, message: "Logged in successfully" };
}
