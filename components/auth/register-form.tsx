"use client";

import { Button } from "../common/button";
import Input from "../common/input";
import Spinner from "../common/loader";
import { useAuth } from "@/modules/auth/hooks/auth.hook";

const RegisterForm = () => {
  const { registerState, registrationPending, registerAction } = useAuth();

  return (
    <form action={registerAction} className="space-y-4">
      <div>
        <Input
          placeholder="John Doe"
          id="name"
          name="name"
          label="Name"
          // inputSize="lg"
          autoFocus
        />
        {registerState?.errors?.name && (
          <p className="text-destructive mt-2">{registerState?.errors?.name}</p>
        )}
      </div>

      <div>
        <Input
          placeholder="john@example.com"
          id="email"
          name="email"
          label="Email"
          // inputSize="lg"
        />
        {registerState?.errors?.email && (
          <p className="text-destructive mt-2">
            {registerState?.errors?.email}
          </p>
        )}
      </div>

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

      <Button
        disabled={registrationPending}
        size="xl"
        className="w-full font-semibold text-base"
      >
        {registrationPending ? <Spinner /> : " Create account"}
      </Button>
    </form>
  );
};

export default RegisterForm;
