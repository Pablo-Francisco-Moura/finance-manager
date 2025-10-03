"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { GridTable } from "@/components/GridTable";
import { Typography } from "@mui/material";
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
      }}
    >
      <Typography variant="h4">Dashboard</Typography>

      <Typography variant="body1">Welcome! You are logged in.</Typography>

      <div
        style={{
          flex: 1,
          width: "100%",
          height: "100%",
          display: "flex",
          overflow: "auto",
        }}
      >
        {/* <GridTable /> */}
        <FinancialSummary />
        <GridTable />
      </div>
    </div>
  );
}
