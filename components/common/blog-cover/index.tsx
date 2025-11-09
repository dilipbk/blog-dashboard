import { cn } from "@/utils/cn";
import Logo from "../logo";

const solidGradients = [
  ["oklch(0.704 0.191 22.216)", "oklch(0.606 0.25 292.717)"],
];

const DefaultBlogCover = () => {
  return (
    <div
      className={
        "w-full h-auto min-h-24 aspect-video flex items-center justify-center bg-ring/40 rounded-lg"
      }
    >
      <Logo />
    </div>
  );
};

export default DefaultBlogCover;
