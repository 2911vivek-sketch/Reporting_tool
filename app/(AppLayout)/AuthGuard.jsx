"use client";

import Loader from "@/shared/layouts-components/loader/loader";
import { getUserDetails } from "@/shared/redux/userDetails/thunk";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRoleContext } from "@/shared/layouts-components/contextapi";
import { ROLES } from "@/access-control/roles";
import { canAccessRoute } from "@/access-control/routeAccess";
import { useTokenAuthRedirect } from "@/shared/hooks/auth/useTokenAuthRedirect";

const AuthGuard = ({ children }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const { selectedRole } = useRoleContext();
  const { hasToken, shouldRender, isCheckingToken } = useTokenAuthRedirect({
    mode: "protected",
    redirectTo: "/auth/login",
  });

  const { isLoading, status = 0, data } = useSelector(
    (state) => state?.UserDetails || {}
  );

  const roles = data?.data?.roles || [];

  const activeRole = useMemo(() => {
    if (!roles.length) return null;

    const isSuperAdmin = roles.includes(ROLES.SUPER);

    if (selectedRole && !isSuperAdmin && roles.includes(selectedRole)) {
      return selectedRole;
    }

    return roles[0];
  }, [roles, selectedRole]);

  const hasRouteAccess = useMemo(() => {
    if (!pathname || !activeRole) return false;
    return canAccessRoute(activeRole, pathname);
  }, [activeRole, pathname]);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    if (isCheckingToken) {
      return;
    }

    if (!hasToken) {
      setIsAuthenticated(false);
      setIsCheckingAuth(false);
      return;
    }

    const checkAuth = async () => {
      await dispatch(getUserDetails());
      setIsCheckingAuth(false);
    };

    checkAuth();
  }, [dispatch, hasToken, isCheckingToken]);

  useEffect(() => {
    if (!isCheckingAuth && hasToken) {
      if (status === 401) {
        setIsAuthenticated(false);
        router.replace("/auth/login");
      } else {
        setIsAuthenticated(true);

        if (activeRole && !hasRouteAccess) {
          router.replace("/access-denied");
        }
      }
    }
  }, [status, router, isCheckingAuth, activeRole, hasRouteAccess, hasToken]);

  if (isCheckingToken || isCheckingAuth || isLoading) {
    return <Loader />;
  }

  if (!shouldRender) {
    return null;
  }

  if (isAuthenticated && activeRole && !hasRouteAccess) {
    return null;
  }

  return isAuthenticated ? children : null;
};

export default AuthGuard;
