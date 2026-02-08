"use client";

import { usePathname } from "next/navigation";
import DesktopHeader from "./header";
import MobileHeader from "./mobileheader";
import MobileBottomNav from "./mobilemanu";
import Footer from "./footer";

const HIDE_CHROME_PREFIXES = [
  "/admin",
  "/agent",
  "/student",
  "/login",
  "/signup",
  "/forget",
  "/verify",
];

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const hideChrome = HIDE_CHROME_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  if (hideChrome) return children;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <DesktopHeader />
      <MobileHeader />
      {children}
      <MobileBottomNav />
      <Footer />
    </div>
  );
}
