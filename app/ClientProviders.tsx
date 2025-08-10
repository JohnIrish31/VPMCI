"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import * as gtag from "./lib/gtag";

function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) {
      gtag.pageview(pathname);
    }
  }, [pathname]);

  return null;
}

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Analytics />
    </>
  );
}
