"use client";
import { Button, Typography } from "@mui/material";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div
      style={{
        gap: 16,
        height: "100vh",
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: "#f0f2f5",
      }}
    >
      <Typography variant="h4" color="error">
        404 | Page not found!
      </Typography>

      <Button
        color="primary"
        variant="contained"
        onClick={() => router.push("/dashboard")}
      >
        Go to Dashboard
      </Button>
    </div>
  );
}
