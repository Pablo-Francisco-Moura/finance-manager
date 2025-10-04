"use client";
import { Header } from "./Header";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { GridTable } from "@/components/GridTable";
import { FinancialSummary } from "@/components/FinancialSummary";

export default function Dashboard() {
  const router = useRouter();
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div
      style={{
        flex: 1,
        margin: "12px",
        display: "flex",
        overflow: "auto",
        alignItems: "center",
        borderRadius: "10px",
        flexDirection: "column",
        justifyContent: "center",
        border: "1px solid red",
      }}
    >
      <Header />

      <div
        style={{
          gap: "12px",
          flex: 1,
          width: "100%",
          height: "100%",
          display: "flex",
          overflow: "auto",
          border: "1px solid red",
        }}
      >
        <FinancialSummary />
        <GridTable />
      </div>
    </div>
  );
}
