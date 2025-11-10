"use server";

import { getCurrentUser } from "@/lib/get-current-user";
import { PostProps } from "@/modules/posts/@types";
import { revalidatePath } from "next/cache";
import path from "path";
import fs from "fs";
import { PostItemProps } from "./get-posts";

const WPM = 200;

const postsPath = path.join(process.cwd(), "data/posts.json");

export const updatePostAction = async (payload: PostItemProps) => {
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

  const updatedPosts = posts.map((post) =>
    post.id === payload.id
      ? { ...post, title: payload.title, body: payload.body }
      : post
  );

  try {
    fs.writeFileSync(postsPath, JSON.stringify(updatedPosts, null, 2));
  } catch (err) {
    return { success: false, message: "Could not create post" };
  }

  revalidatePath("/");

  return {
    success: true,
    message: "Post updated successfully",
    data: payload,
  };
};
