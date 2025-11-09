import { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  title: string;
  description?: string;
  className?: string;
}

type MetaProps = {
  author: string;
  createdAt: string;
  readTime: string;
};

export interface PostCardProps {
  title: string;
  description: string;
  coverImageUrl?: string;
  meta?: MetaProps;
  className?: string;
}
