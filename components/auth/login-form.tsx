"use client";

import { useAuth } from "@/modules/auth/hooks/auth.hook";
import { Button } from "../common/button";
import Input from "../common/input";
import Spinner from "../common/loader";

const LoginForm = () => {
  const { loginAction, loginPending } = useAuth();
  return (
    <form action={loginAction} className="space-y-4">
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

      <Button
        disabled={loginPending}
        size="xl"
        className="w-full font-semibold text-base"
      >
        {loginPending ? <Spinner /> : "Login"}
      </Button>
    </form>
  );
};

export default LoginForm;
