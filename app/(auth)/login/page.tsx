import LoginForm from "@/components/auth/login-form";
import RegisterForm from "@/components/auth/register-form";
import Card from "@/components/common/card";
import ThemeToggler from "@/components/common/theme/ThemeToggler";
import Link from "next/link";
import React from "react";

const LoginPage = async () => {
  return (
    <div className="min-h-dvh p-4 mx-auto max-w-xl items-center justify-center flex flex-col gap-8 relative">
      {/* background circles */}
      <div className="absolute w-[100px] h-[100px] aspect-square bg-primary/50 rounded-full blur-2xl -z-10 top-1/4 right-1/8" />
      <div className="absolute w-[100px] h-[100px] aspect-square bg-primary/50 rounded-full blur-2xl -z-10 bottom-1/4 left-1/8" />
      <Card
        title="Login to your account"
        description="
      Provide your credentials to login"
      >
        <LoginForm />
        <p className="text-center mt-4">
          Do not have an account?{" "}
          <Link href={"/register"} className="text-primary hover:underline">
            Create Now
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default LoginPage;
