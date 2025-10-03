"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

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

      <p>Welcome! You are logged in.</p>
    </div>
  );
}
