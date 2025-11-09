"use server";

import { toast } from "@/lib/toast";
import { cookies } from "next/headers";

import { redirect } from "next/navigation";

export async function logoutUser() {
  const cookieStore = await cookies();
  cookieStore.delete("token");
  redirect("/login");
}
