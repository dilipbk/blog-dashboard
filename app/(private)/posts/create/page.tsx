import Logo from "@/components/common/logo";
import CreatePostForm from "@/modules/posts/components/create-post-form";
import Link from "next/link";

const CreatePostPage = () => {
  return (
    <div>
      <div className="bg-accent/30 p-6 rounded-xl mb-8">
        <h1 className="text-2xl font-semibold">Start creating your ideas 🧠</h1>
        <p className="mt-2 flex items-center gap-2 font-medium text-foreground/80">
          <Link className="text-primary hover:text-primary/80" href="/">
            Dashboard
          </Link>
          <span>&gt;</span>
          <span>Create Post</span>
        </p>
      </div>
      <div className="@container">
        <CreatePostForm />
      </div>
    </div>
  );
};

export default CreatePostPage;
