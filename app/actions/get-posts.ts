"use server";

import path from "path";
import fs from "fs";
import { getAllUsers } from "./getUsers";

export type PostItemProps = {
  title: string;
  body: string;
  userId: number;
  id: number;
  author: string | null;
  createdAt: string;
  readTime?: number;
};

const postsPath = path.join(process.cwd(), "data/posts.json");

export const getAllPosts = async (): Promise<{
  success: boolean;
  data?: PostItemProps[];
  message?: string;
}> => {
  let posts: PostItemProps[] = [];
  try {
    posts = JSON.parse(fs.readFileSync(postsPath, "utf8"));
  } catch (e) {
    posts = [];
    return { success: false, data: [] };
  }

  const users: { id: number; name: string }[] = await getAllUsers();

  const postsWithAuthor = posts.map((post) => {
    const author = users.find((user) => user.id === post.userId)?.name ?? null;
    return { ...post, author };
  });

  return {
    success: true,
    data: postsWithAuthor,
    message: "Post created successfully",
  };
};

export const getPostDetail = async (
  id: number
): Promise<{
  success: boolean;
  data?: PostItemProps;
  message?: string;
}> => {
  let posts: PostItemProps[] = [];
  try {
    posts = JSON.parse(fs.readFileSync(postsPath, "utf8"));
  } catch (e) {
    posts = [];
    return { success: false, data: undefined };
  }

  const postDetail = posts.find((post) => post.id === id);

  return {
    success: true,
    data: postDetail,
    message: "Post created successfully",
  };
};
