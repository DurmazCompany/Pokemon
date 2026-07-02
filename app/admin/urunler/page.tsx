"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminProductsRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/admin");
  }, [router]);

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: "#111113", color: "#ffffff" }}>
      Yönlendiriliyorsunuz...
    </div>
  );
}
