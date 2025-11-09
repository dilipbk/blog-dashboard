"use server";

import { getCurrentUser } from "@/lib/get-current-user";

export const getUserData = async () => {
  return await getCurrentUser();
};
