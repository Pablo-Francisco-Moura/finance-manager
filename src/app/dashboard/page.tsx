"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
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
        margin: "10px",
        display: "flex",
        overflow: "auto",
        alignItems: "center",
        flexDirection: "column",
        justifyContent: "center",
        border: "3px solid blue",
        borderRadius: "10px",
      }}
    >
      <Typography variant="h4">Dashboard</Typography>

      <Typography variant="body1">Welcome! You are logged in.</Typography>

      <div
        style={{
          border: "1px solid red",
          flex: 1,
          width: "100%",
          height: "100%",
          display: "flex",
          overflow: "auto",
        }}
      >
        {/* <GridTable /> */}
        <FinancialSummary />
      </div>
    </div>
  );
}
