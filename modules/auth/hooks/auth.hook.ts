import { loginUser } from "@/app/actions/login";
import { registerUser } from "@/app/actions/register";
import { getUserData } from "@/app/actions/user-action";
import { toast } from "@/lib/toast";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useLayoutEffect, useState } from "react";

export const useAuth = () => {
  const router = useRouter();

  const [user, setUser] = useState<{
    name: string;
    email: string;
    id: number;
  } | null>(null);

  const isAuthenticated = !!user;

  const [registerState, registerAction, registrationPending] = useActionState(
    registerUser,
    null
  );

  const [loginState, loginAction, loginPending] = useActionState(
    loginUser,
    null
  );

  useEffect(() => {
    (async () => {
      const user = await getUserData();
      if (user) {
        setUser(user);
        router.replace("/");
      } else setUser(null);
    })();
  }, [router]);

  useEffect(() => {
    if (registerState?.success) {
      toast.success(registerState.message!);
      router.replace("/login");
    }

    if (
      registerState?.success === false &&
      typeof registerState.error === "string"
    )
      toast.error(registerState.error);

    if (loginState?.error) {
      toast.error(loginState.error);
    }
    if (loginState?.success) {
      toast.success(loginState.message);
      router.replace("/");
    }
  }, [registerState, loginState, router]);

  return {
    registerState,
    registerAction,
    registrationPending,
    loginState,
    loginAction,
    loginPending,
    user,
    isAuthenticated,
  };
};
