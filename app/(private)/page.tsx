import { PostCardProps } from "@/components/common/card/interface";
import PostCard from "@/components/common/card/post-card";
import Logo from "@/components/common/logo";

export const dummyPosts: PostCardProps[] = [
  {
    title: "Mastering React Hooks: A Beginner’s Guide",
    description:
      "Learn how to simplify your React code and improve performance using built-in hooks like useState, useEffect, and useMemo.",
    coverImageUrl: "/images/react-hooks.jpg",
    meta: {
      author: "Dilip BK",
      createdAt: "2025-01-10",
      readTime: "5 min read",
    },
  },
  {
    title: "Understanding JavaScript Closures with Real Examples",
    description:
      "Closures are a powerful concept in JavaScript. This post breaks them down in simple terms with easy-to-follow examples.",
    coverImageUrl: "/images/js-closures.jpg",
    meta: {
      author: "Jane Doe",
      createdAt: "2025-01-12",
      readTime: "6 min read",
    },
  },
  {
    title: "10 Common Mistakes in Next.js Projects and How to Avoid Them",
    description:
      "Avoid these common pitfalls that most developers face when building apps with Next.js.",
    coverImageUrl: "/images/nextjs-mistakes.jpg",
    meta: {
      author: "Dilip BK",
      createdAt: "2025-01-15",
      readTime: "7 min read",
    },
  },
  {
    title: "The Ultimate Guide to Zustand for State Management",
    description:
      "Zustand is a lightweight state management library for React. Learn how to use it effectively with practical examples.",
    coverImageUrl: "/images/zustand-guide.jpg",
    meta: {
      author: "John Smith",
      createdAt: "2025-01-18",
      readTime: "8 min read",
    },
  },
  {
    title: "Building Scalable APIs with Node.js and Express",
    description:
      "A step-by-step guide to structuring your Express app for scalability, maintainability, and performance.",
    coverImageUrl: "/images/node-api.jpg",
    meta: {
      author: "Dilip BK",
      createdAt: "2025-01-20",
      readTime: "10 min read",
    },
  },
  {
    title: "Demystifying JWT Authentication in Modern Web Apps",
    description:
      "Understand how JSON Web Tokens work and how to implement secure authentication in your backend.",
    coverImageUrl: "/images/jwt-auth.jpg",
    meta: {
      author: "Sarah Lee",
      createdAt: "2025-01-25",
      readTime: "6 min read",
    },
  },
  {
    title: "Optimizing React Apps for Better Performance",
    description:
      "Simple yet effective tips to make your React applications faster and more responsive.",
    coverImageUrl: "/images/react-performance.jpg",
    meta: {
      author: "Dilip BK",
      createdAt: "2025-01-28",
      readTime: "5 min read",
    },
  },
  {
    title: "TypeScript Tips Every JavaScript Developer Should Know",
    description:
      "Make your code safer and cleaner by mastering these essential TypeScript tips and tricks.",
    coverImageUrl: "/images/typescript-tips.jpg",
    meta: {
      author: "Emily Carter",
      createdAt: "2025-02-01",
      readTime: "8 min read",
    },
  },
  {
    title: "A Practical Guide to Deploying Next.js on Vercel",
    description:
      "Learn how to deploy your Next.js applications seamlessly using Vercel’s hosting platform.",
    coverImageUrl: "/images/vercel-deploy.jpg",
    meta: {
      author: "Dilip BK",
      createdAt: "2025-02-04",
      readTime: "4 min read",
    },
  },
  {
    title: "Understanding Database Indexing for Faster Queries",
    description:
      "Discover how indexing works in databases like MySQL and PostgreSQL to speed up query performance.",
    coverImageUrl: "/images/db-indexing.jpg",
    meta: {
      author: "Michael Tan",
      createdAt: "2025-02-07",
      readTime: "9 min read",
    },
  },
];

const DashboardPage = () => {
  return (
    <div>
      <div className="bg-accent/30 p-6 rounded-xl mb-8">
        <h1 className="text-2xl font-semibold">Good morning Dilip 👋</h1>
        <p className="mt-2 text-foreground/90">
          Explore and learn everything you wish for in our platform
        </p>
      </div>
      <div className="@container">
        <h1 className="flex items-center font-medium text-lg gap-2 mb-6">
          Posts from <Logo />
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {dummyPosts?.map(({ title, description, meta }) => (
            <PostCard
              key={title}
              title={title}
              description={description}
              meta={meta}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
