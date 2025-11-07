import { InputProps } from "./interface";

const Input = ({
  id,
  type = "text",
  name,
  label,
  className,
  optional,
  ...rest
}: InputProps) => {
  return (
    <label className=" w-full flex flex-col gap-3" htmlFor={id}>
      <p className="font-medium">
        {label}{" "}
        {optional && <span className="text-foreground/60">(optional)</span>}
      </p>
      <input
        className={`p-3 border border-border focus:ring-1 focus:ring-ring  rounded-lg outline-none ${className}`}
        type={type}
        name={name}
        id={id}
        {...rest}
      />
    </label>
  );
};

export default Input;
