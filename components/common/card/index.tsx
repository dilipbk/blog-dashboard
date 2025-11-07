import { CardProps } from "./interface";

const Card = ({ children, title, description }: CardProps) => {
  return (
    <div className="card min-w-xs w-full border border-border max-w-xl bg-card space-y-2 rounded-xl p-6">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-foreground/90 border-b pb-4 border-border">
        {description}
      </p>
      <div className="mt-6 mb-3">{children}</div>
    </div>
  );
};

export default Card;
