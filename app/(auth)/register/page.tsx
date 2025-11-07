import RegisterForm from "@/components/auth/register-form";
import Card from "@/components/common/card";
import ThemeToggler from "@/components/common/theme/ThemeToggler";
import React from "react";

const RegisterPage = async () => {
  return (
    <div className="min-h-dvh p-4 mx-auto max-w-xl items-center justify-center flex flex-col gap-8">
      <div className="flex w-full items-center gap-4 justify-between">
        <button className="self-start px-3 text-sm py-2 border border-foreground font-medium hover:text-foreground/70 hover:border-foreground/70 rounded-md">
          Back to login
        </button>
        <ThemeToggler />
      </div>
      <Card
        title="Create Account"
        description="
      Create your account and explore our posts"
      >
        <RegisterForm />
      </Card>
    </div>
  );
};

export default RegisterPage;
