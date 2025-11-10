"use server";

import { getCurrentUser } from "@/lib/get-current-user";
import { revalidatePath } from "next/cache";
import path from "path";
import fs from "fs";
import { PostItemProps } from "./get-posts";

const postsPath = path.join(process.cwd(), "data/posts.json");

export const deletePostAction = async (id: number) => {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, message: "Please login to create post" };
  }

  let posts: PostItemProps[] = [];
  try {
    posts = JSON.parse(fs.readFileSync(postsPath, "utf8"));
  } catch (e) {
    posts = [];
  }

  const updatedPosts = posts.filter((post) => post.id !== id);

  try {
    fs.writeFileSync(postsPath, JSON.stringify(updatedPosts, null, 2));
  } catch (err) {
    return { success: false, message: "Could not create post" };
  }

  revalidatePath("/");

  return {
    success: true,
    message: "Post Deleted successfully",
    data: null,
  };
};
