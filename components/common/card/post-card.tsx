import React from "react";
import { PostCardProps } from "./interface";
import Image from "next/image";
import DefaultBlogCover from "../blog-cover";
import { cn } from "@/utils/cn";
import Icon from "../icon";

const PostCard = ({
  title,
  description,
  coverImageUrl,
  meta,
  className,
}: PostCardProps) => {
  return (
    <div
      className={cn(
        "p-5 post-card rounded-xl group hover:bg-accent/40 bg-accent/20 relative border border-border",
        className
      )}
    >
      {coverImageUrl ? (
        <Image
          className="aspect-video"
          src={coverImageUrl}
          alt={title}
          width={400}
          height={400}
        />
      ) : (
        <DefaultBlogCover />
      )}
      <div className="text-sm text-foreground/80 font-medium flex items-center gap-4 mt-4">
        <p className="flex items-center gap-1">
          <Icon name="user" size={16} /> {meta?.author}
        </p>
        <p className="flex items-center gap-1">
          <Icon name="calendar" size={16} /> {meta?.createdAt}
        </p>
        <p className="flex items-center gap-1">
          <Icon name="eye" size={16} /> {meta?.readTime}
        </p>
      </div>
      <h2 className="text-xl font-semibold my-4 text-foreground/90 leading-relaxed">
        {title}
      </h2>
      <p className="leading-relaxed text-foreground/90">{description}</p>

      {/* background patterns */}
      <div className="absolute bottom-0 left-0 w-[250px] h-[150px] aspect-square rounded-full  bg-destructive/5 blur-3xl" />
    </div>
  );
};

export default PostCard;
