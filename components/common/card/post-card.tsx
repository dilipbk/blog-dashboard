import { PostCardProps } from "./interface";
import Image from "next/image";
import DefaultBlogCover from "../blog-cover";
import { cn } from "@/utils/cn";
import Icon from "../icon";
import Link from "next/link";
import { redirect } from "next/navigation";
import { toast } from "@/lib/toast";

const PostCard = ({
  title,
  description,
  coverImageUrl,
  meta,
  id,
  className,
  shouldRedirect,
}: PostCardProps) => {
  return (
    <div
      onClick={() => {
        if (shouldRedirect) redirect(`/posts/${id}/update`);
        toast.error("You can't update posts from another user");
      }}
      className={cn(
        "p-5 post-card overflow-hidden rounded-xl group cursor-pointer hover:bg-accent/40 bg-accent/20 relative border border-border",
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
        {meta?.author !== null && (
          <p className="flex items-center gap-1">
            <Icon name="user" size={16} /> {meta?.author}
          </p>
        )}

        {meta?.createdAt && (
          <p className="flex items-center gap-1">
            <Icon name="calendar" size={16} /> {meta?.createdAt}
          </p>
        )}
        {meta?.readTime && (
          <p className="flex items-center gap-1">
            <Icon name="eye" size={16} /> {meta?.readTime}
          </p>
        )}
      </div>
      <h2 className="block text-xl transition-colors duration-300 font-semibold my-4 leading-7 text-foreground/90 group-hover:text-primary">
        {title}
      </h2>

      <p className="leading-relaxed text-foreground/90 max-h-[calc(1.625em*3)] overflow-hidden">
        {description}
      </p>

      {/* background patterns */}
      <div className="absolute bottom-0 left-0 w-[250px] h-[150px] aspect-square rounded-full  bg-destructive/5 blur-3xl" />
    </div>
  );
};

export default PostCard;
