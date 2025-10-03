"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Typography } from "@mui/material";
import { TRANSACTIONS } from "@/constants/transactions";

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
        }}
      >
        {TRANSACTIONS.map((t) => (
          <div
            key={t.date}
            style={{ display: "flex", gap: "1rem", border: "1px solid red" }}
          >
            <Typography variant="body2">{t.date}</Typography>
            <Typography variant="body2">{t.amount}</Typography>
          </div>
        ))}
      </div>
    </div>
  );
}
