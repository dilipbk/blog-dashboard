import RegisterForm from "@/components/auth/register-form";
import { buttonVariants } from "@/components/common/button";
import Card from "@/components/common/card";
import Icon from "@/components/common/icon";
import ThemeToggler from "@/components/common/theme/ThemeToggler";
import Link from "next/link";
import React from "react";

const RegisterPage = async () => {
  // const response = await fetch(
  //   process.env.NEXT_PUBLIC_APP_URL! + "/api/register",
  //   {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       name: "dilip",
  //       email: "dilip@gmail.com",
  //       password: "123456",
  //     }),
  //   }
  // );

  return (
    <div className="min-h-dvh p-4 mx-auto max-w-xl items-center justify-center flex flex-col gap-8 relative">
      {/* background circles */}
      <div className="absolute w-[150px] h-[150px] aspect-square bg-primary/50 rounded-full blur-2xl -z-10 top-1/5 right-1/8" />
      <div className="absolute w-[150px] h-[150px] aspect-square bg-primary/50 rounded-full blur-2xl -z-10 bottom-1/8 left-1/8" />
      <div className="flex w-full items-center gap-4 justify-between">
        <Link
          href={"/login"}
          className={buttonVariants({ variant: "secondary" })}
        >
          <Icon name="chevron-left" />
          Back to login
        </Link>
        <ThemeToggler />
      </div>
      <Card
        title="Create Account"
        description="
      Create your account and explore our posts"
      >
        <RegisterForm />

        <p className="text-center mt-4">
          Already have an account?{" "}
          <Link href={"/login"} className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default RegisterPage;
