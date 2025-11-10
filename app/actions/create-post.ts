"use server";

import { getCurrentUser } from "@/lib/get-current-user";
import { PostProps } from "@/modules/posts/@types";
import { revalidatePath } from "next/cache";
import path from "path";
import fs from "fs";

const WPM = 200;

const postsPath = path.join(process.cwd(), "data/posts.json");

export const createPostAction = async (payload: PostProps) => {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, message: "Please login to create post" };
  }

  const postPayload = {
    title: payload.title,
    body: payload.body,
    userId: user.id,
    id: Date.now(),
    createdAt: new Date().toLocaleDateString(),
    readTime: payload.body.split(" ").length / WPM,
  };
  let posts = [];
  try {
    posts = JSON.parse(fs.readFileSync(postsPath, "utf8"));
  } catch (e) {
    posts = [];
  }

  posts = [...posts, postPayload];

  try {
    fs.writeFileSync(postsPath, JSON.stringify(posts, null, 2));
  } catch (err) {
    return { success: false, message: "Could not create post" };
  }

  revalidatePath("/");

  return {
    success: true,
    message: "Post created successfully",
    data: postPayload,
  };
};
