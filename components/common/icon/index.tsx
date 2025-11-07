import { DynamicIcon } from "lucide-react/dynamic";
import { IconProps } from "./interface";

const Icon = ({ name, color, size = 24 }: IconProps) => (
  <DynamicIcon name={name} color={color} size={size} />
);

export default Icon;
