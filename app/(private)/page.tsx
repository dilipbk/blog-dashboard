import Logo from "@/components/common/logo";
import Posts from "@/modules/posts/components/Posts";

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
        <Posts />
      </div>
    </div>
  );
};

export default DashboardPage;
