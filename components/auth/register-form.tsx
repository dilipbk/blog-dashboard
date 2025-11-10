"use client";

import { Button } from "../common/button";
import Input from "../common/input";
import Spinner from "../common/loader";
import { useAuth } from "@/modules/auth/hooks/auth.hook";

const RegisterForm = () => {
  const {
    onRegister,
    formRegister,
    registerFormState: { errors },
    registration_processing,
  } = useAuth();

  return (
    <form onSubmit={onRegister} className="space-y-4">
      <div>
        <Input
          placeholder="John Doe"
          id="name"
          register={formRegister("name")}
          error={errors.name?.message}
          label="Name"
          autoFocus
        />
      </div>

      <div>
        <Input
          placeholder="john@example.com"
          id="email"
          register={formRegister("email")}
          error={errors.email?.message}
          label="Email"
        />
      </div>

      <Input
        type="password"
        placeholder="Password"
        id="password"
        register={formRegister("password")}
        error={errors.password?.message}
        label="Password"
      />

      <Input
        type="password"
        placeholder="Repeat Password"
        id="confirm-password"
        register={formRegister("password_confirm")}
        error={errors.password_confirm?.message}
        label="Confirm Password"
        // inputSize="lg"
      />

      <Button
        disabled={registration_processing}
        size="xl"
        className="w-full font-semibold text-base"
      >
        {registration_processing ? <Spinner /> : " Create account"}
      </Button>
    </form>
  );
};

export default RegisterForm;
