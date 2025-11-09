"use server";
import fs from "fs";
import path from "path";
import { cookies } from "next/headers";
import { hashPassword } from "@/lib/bcrypt";
import { createToken } from "@/lib/jwt";
import { z } from "zod";
import { redirect } from "next/navigation";

const usersPath = path.join(process.cwd(), "data/users.json");

// ✅ Define schema once
const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function registerUser(_state: unknown, formData: FormData) {
  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = registerSchema.safeParse(rawData);
  if (!result.success) {
    return { success: false, errors: result.error.flatten().fieldErrors };
  }

  const { name, email, password } = result.data;

  let users = [];

  try {
    users = JSON.parse(fs.readFileSync(usersPath, "utf8"));
  } catch (e) {
    console.log(e);
    users = [];
  }

  if (users.find((u: z.infer<typeof registerSchema>) => u.email === email)) {
    return { success: false, error: "Email already exists" };
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password: hashPassword(password),
  };

  users.push(newUser);
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  return { success: true, message: "Registration successful" };
}
