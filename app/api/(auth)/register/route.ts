import { NextRequest, NextResponse } from "next/server";
import { email, z, ZodError } from "zod";
import users from "@/data/users.json";
import { uuid } from "zod";
import path from "path";
import fs from "fs";

const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email").min(1, "Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const filePath = path.join(process.cwd(), "data/users.json");

export const POST = async (req: NextRequest) => {
  try {
    const body: Record<string, string> = await req.json();

    const validated = registerSchema.parse(body);

    const fileData = fs.readFileSync(filePath, "utf-8");
    const users = JSON.parse(fileData || "[]");

    // Add new user
    users.push(validated);

    // Write back to file
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    return NextResponse.json("User registered successfully", { status: 200 });
  } catch (err) {
    if (err instanceof ZodError) {
      const errorBody = JSON.parse(err.message).map(
        (err: { path: string; message: string }) => ({
          path: err?.path[0],
          message: err.message,
        })
      );
      return NextResponse.json({ error: errorBody }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
};
