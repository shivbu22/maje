"use client";

import { ReactNode, useEffect, useState } from "react";
import { PageLoader } from "@/components/layout/PageProgress";
import { usePrefersReducedMotion } from "@/hooks/useMotion";

export default function AppShell({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setLoading(false);
    }
  }, [reduced]);

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <>
      {loading && <PageLoader onDone={() => setLoading(false)} />}
      <div
        className="transition-opacity duration-700 will-change-opacity"
        style={{ opacity: loading ? 0 : 1 }}
      >
        {!loading && children}
      </div>
    </>
  );
}
