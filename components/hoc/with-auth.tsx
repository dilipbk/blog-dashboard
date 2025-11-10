import React, { JSX, useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/modules/auth/hooks/auth.hook";

export function withAuth<P extends JSX.IntrinsicAttributes>(
  WrappedComponent: React.ComponentType<P>
) {
  const ProtectedComponent = (props: P) => {
    const router = useRouter();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
      if (!isAuthenticated) router.replace("/login");
    }, [router, isAuthenticated]);

    return <WrappedComponent {...props} />;
  };

  return ProtectedComponent;
}
