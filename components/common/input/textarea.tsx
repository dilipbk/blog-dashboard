import { PostProps } from "@/modules/posts/@types";
import { cn } from "@/utils/cn";
import { cva, VariantProps } from "class-variance-authority";
import { UseFormRegister } from "react-hook-form";

const inputVariants = cva(
  "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input min-h-10 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "border-input",
        outline: "border-none border-b border-border",
        link: "border-none",
      },
      inputSize: {
        default: "h-11 has-[>svg]:px-3",
        sm: "h-9 rounded-md gap-1.5 has-[>svg]:px-2.5",
        lg: "h-12 rounded-lg has-[>svg]:px-4",
        xl: "h-14 rounded-lg has-[>svg]:px-4",
        "2xl": "h-16 rounded-xl has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
        auto: "h-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
    },
  }
);

interface InputProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof inputVariants> {
  label?: string;
  optional?: boolean;
  rootClass?: string;
  register: ReturnType<UseFormRegister<PostProps>>;
  error?: string;
}

const TextArea: React.FC<InputProps> = ({
  id,
  name,
  label,
  className,
  rootClass,
  variant,
  inputSize,
  optional,
  register,
  error,
  ...rest
}) => {
  return (
    <label className={cn("w-full flex flex-col gap-3", rootClass)} htmlFor={id}>
      <p className="font-medium">
        {label}
        {optional && <span className="text-foreground/60">(optional)</span>}
      </p>
      <textarea
        className={cn(inputVariants({ variant, inputSize }), className)}
        {...register}
        id={id}
        {...rest}
      />
      {error && <p className="text-destructive text-sm">{error}</p>}
    </label>
  );
};

export default TextArea;
