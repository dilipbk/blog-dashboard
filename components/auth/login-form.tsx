import { Button } from "../common/button";
import Input from "../common/input";

const LoginForm = () => {
  return (
    <form className="space-y-4">
      <Input
        placeholder="john@example.com"
        id="email"
        name="email"
        label="Email"
        // inputSize="lg"
        autoFocus
      />
      <Input
        type="password"
        placeholder="Password"
        id="password"
        name="password"
        label="Password"
        // inputSize="lg"
      />

      <Button size="xl" className="w-full font-semibold text-base">
        Login
      </Button>
    </form>
  );
};

export default LoginForm;
