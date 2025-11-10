"use client";

import { useAuth } from "@/modules/auth/hooks/auth.hook";
import { Button } from "../common/button";
import Input from "../common/input";
import Spinner from "../common/loader";

const LoginForm = () => {
  const {
    onLogin,
    login_processing,
    loginRegister,
    loginFormState: { errors },
  } = useAuth();
  return (
    <form onSubmit={onLogin} className="space-y-4">
      <Input
        placeholder="john@example.com"
        id="email"
        register={loginRegister("email")}
        error={errors.email?.message}
        label="Email"
        autoFocus
      />

      <Input
        type="password"
        placeholder="Password"
        id="password"
        register={loginRegister("password")}
        error={errors.password?.message}
        label="Password"
      />

      <Button
        disabled={login_processing}
        size="xl"
        className="w-full font-semibold text-base"
      >
        {login_processing ? <Spinner /> : "Login"}
      </Button>
    </form>
  );
};

export default LoginForm;
