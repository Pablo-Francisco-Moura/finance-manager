"use client";
import { Header } from "./Header";
import { Filters } from "@/components/Filters";
import { Content } from "./Content";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const router = useRouter();

  const [isAllowed, setIsAllowed] = useState<boolean | null>(null);
  const [openFilters, setOpenFilters] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      router.replace("/login");
      setIsAllowed(false);
    } else {
      setIsAllowed(true);
    }
  }, [router]);

  if (isAllowed === null || isAllowed === false) {
    return null;
  } else {
    return (
      <div
        style={{
          gap: "12px",
          flex: 1,
          margin: "12px",
          display: "flex",
          padding: "12px",
          overflow: "auto",
          alignItems: "center",
          borderRadius: "10px",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#cbd1d6",
        }}
      >
        <Header openFilters={openFilters} setOpenFilters={setOpenFilters} />

        <Filters open={openFilters} onClose={() => setOpenFilters(false)} />

        <Content />
      </div>
    );
  }
}
