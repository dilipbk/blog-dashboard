import { Button } from "../common/button";
import Icon from "../common/icon";
import Input from "../common/input";

const RegisterForm = () => {
  return (
    <form className="space-y-4">
      <Input
        placeholder="John Doe"
        id="name"
        name="name"
        label="Name"
        // inputSize="lg"
        autoFocus
      />
      <Input
        placeholder="john@example.com"
        id="email"
        name="email"
        label="Email"
        // inputSize="lg"
      />
      <Input
        type="password"
        placeholder="Password"
        id="password"
        name="password"
        label="Password"
        // inputSize="lg"
      />
      <Input
        type="password"
        placeholder="Repeat Password"
        id="confirm-password"
        name="password"
        label="Confirm Password"
        // inputSize="lg"
      />

      <Button size="xl" className="w-full font-semibold text-base">
        Create account
      </Button>
    </form>
  );
};

export default RegisterForm;
