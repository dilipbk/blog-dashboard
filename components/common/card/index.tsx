import { cn } from "@/utils/cn";
import { CardProps } from "./interface";

const Card = ({ children, title, description, className }: CardProps) => {
  return (
    <div
      className={cn(
        "card min-w-xs w-full border border-border max-w-xl bg-card/80 space-y-2 rounded-xl p-6",
        className
      )}
    >
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-foreground/90 border-b pb-4 border-border">
        {description}
      </p>
      <div className="mt-6">{children}</div>
    </div>
  );
};

export default Card;
