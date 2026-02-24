"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { buildApiUrl } from "@/lib/courseenglishApi";

const ROLE_TO_DASHBOARD = {
  admin: "/admin/dashboard",
  lg_student: "/student/dashboard",
  student: "/student/dashboard",
  lg_agent: "/agent/dashboard",
  agent: "/agent/dashboard",
  uni_agent: "/agent/dashboard",
};

function getDashboardPath(role) {
  return ROLE_TO_DASHBOARD[role] || "/";
}

export default function AuthGate({ allowedRoles = [], children }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const allowed = useMemo(() => new Set(allowedRoles), [allowedRoles]);

  useEffect(() => {
    const run = async () => {
      try {
      const token = localStorage.getItem("auth_token");
      const rawUser = localStorage.getItem("auth_user");
      const user = rawUser ? JSON.parse(rawUser) : null;
      const role = user?.role;

      if (!token || !role) {
        router.replace("/login");
        return;
      }

      const tokenType = localStorage.getItem("auth_token_type") || "Bearer";
      const meRes = await fetch(buildApiUrl("/auth/me"), {
        headers: {
          Accept: "application/json",
          Authorization: `${tokenType} ${token}`,
        },
        cache: "no-store",
      });

      if (!meRes.ok) {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("auth_token_type");
        localStorage.removeItem("auth_user");
        router.replace("/login");
        return;
      }

      const meJson = await meRes.json();
      const liveRole = meJson?.user?.role || role;
      if (meJson?.user) {
        localStorage.setItem("auth_user", JSON.stringify(meJson.user));
      }

      if (allowed.size && !allowed.has(liveRole)) {
        router.replace(getDashboardPath(liveRole));
        return;
      }

      setChecked(true);
      } catch {
      router.replace("/login");
      }
    };

    run();
  }, [allowed, router]);

  if (!checked) return null;
  return children;
}
