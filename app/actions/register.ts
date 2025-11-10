"use server";
import { hashPassword } from "@/lib/bcrypt";
import { RegisterProps } from "@/modules/auth/@types";
import fs from "fs";
import path from "path";
import { z } from "zod";

const usersPath = path.join(process.cwd(), "data/users.json");

// ✅ Define schema once
const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function registerUser(data: RegisterProps) {
  const result = registerSchema.safeParse(data);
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
