import { loginUser } from "@/app/actions/login";
import { registerUser } from "@/app/actions/register";
import { getUserData } from "@/app/actions/user-action";
import { toast } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import {
  LoginProps,
  loginSchema,
  RegisterProps,
  registerSchema,
} from "../@types";
import { zodResolver } from "@hookform/resolvers/zod";

export const useAuth = () => {
  const router = useRouter();

  const [user, setUser] = useState<{
    name: string;
    email: string;
    id: number;
  } | null>(null);

  const {
    register: formRegister,
    formState: registerFormState,
    handleSubmit: handleRegister,
    reset: resetRegistrationForm,
  } = useForm<RegisterProps>({
    defaultValues: {
      email: "",
      password: "",
      password_confirm: "",
      name: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const {
    register: loginRegister,
    formState: loginFormState,
    handleSubmit: handleLogin,
    reset: resetLoginForm,
  } = useForm<LoginProps>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const isAuthenticated = !!user;

  const [registration_processing, startRegistration] = useTransition();
  const [login_processing, startLogin] = useTransition();

  useEffect(() => {
    (async () => {
      const user = await getUserData();
      if (user) {
        setUser(user);
        router.replace("/");
      } else {
        router.replace("/login");
        setUser(null);
      }
    })();
  }, [router]);

  const onRegister = handleRegister((data) => {
    startRegistration(async () => {
      const registerState = await registerUser(data);
      if (!registerState.success && registerState.error) {
        toast.error(registerState?.error);
        return;
      }
      if (registerState.success && registerState.message) {
        resetRegistrationForm();
        toast.success(registerState?.message);
        router.replace("/login");
      }
    });
  });

  const onLogin = handleLogin((data) => {
    startLogin(async () => {
      const loginState = await loginUser(data);
      if (!loginState.success && loginState.error) {
        toast.error(loginState?.error);
        return;
      }
      if (loginState.success && loginState.message) {
        resetLoginForm();
        toast.success(loginState?.message);
        router.replace("/");
      }
    });
  });

  return {
    onRegister,
    registration_processing,
    user,
    isAuthenticated,
    formRegister,
    registerFormState,
    onLogin,
    login_processing,
    loginRegister,
    loginFormState,
  };
};
