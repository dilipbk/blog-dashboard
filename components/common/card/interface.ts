import { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  title: string;
  description?: string;
  className?: string;
}

type MetaProps = {
  author: string | null;
  createdAt: string;
  readTime?: number;
};

export interface PostCardProps {
  id: number;
  title: string;
  description: string;
  coverImageUrl?: string;
  meta?: MetaProps;
  className?: string;
  shouldRedirect: boolean;
  onDelete: (id: number) => void;
  deleting?: boolean;
}
