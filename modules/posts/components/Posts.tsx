"use client";

import PostCard from "@/components/common/card/post-card";
import usePosts from "../hooks/posts.hook.ts";
import Spinner from "@/components/common/loader/index";
import { useAuth } from "@/modules/auth/hooks/auth.hook";
// import usePosts from "../hooks/posts.hook.ts";

const Posts = () => {
  const { fetching, posts, handleDelete, deleting } = usePosts();
  const { user } = useAuth();

  if (fetching)
    return (
      <div className="w-fit mx-auto scale-150">
        <Spinner />
      </div>
    );

  if (posts.length === 0) {
    return (
      <div className="w-fit mx-auto scale-150">
        <p>No posts</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
      {posts?.map(
        ({ id, title, body, author, createdAt, readTime, userId }) => (
          <PostCard
            id={id}
            key={title + id + body}
            title={title}
            description={body}
            shouldRedirect={!!(userId === user?.id)}
            meta={{ author, createdAt, readTime }}
            onDelete={handleDelete}
            deleting={deleting}
          />
        )
      )}
    </div>
  );
};

export default Posts;
