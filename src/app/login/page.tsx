"use client";
import { INPUTS } from "@/constants/login";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import { FormInput } from "@/components/FormInput";
import { Button, Typography } from "@mui/material";
import { useState, useEffect } from "react";

export default function Login() {
  const router = useRouter();

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const { login, isLoggedIn } = useAuth();

  // Redirect to dashboard if already logged in.
  useEffect(() => {
    if (isLoggedIn) {
      router.replace("/dashboard");
    }
  }, [isLoggedIn, router]);

  if (isLoggedIn) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Simulates authentication.
    if (user === "admin" && pass === "123") {
      login();
      router.replace("/dashboard");
    } else {
      setError("Invalid username or password!");
    }
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: "#f0f2f5",
      }}
    >
      <Typography color="primary" variant="h4">
        Login
      </Typography>

      <form
        style={{
          gap: "1rem",
          width: "300px",
          display: "flex",
          flexDirection: "column",
        }}
        onSubmit={handleSubmit}
      >
        {INPUTS.map((input) => (
          <FormInput
            key={input}
            type={input}
            label={input === "password" ? "Password" : "User"}
            value={input === "password" ? pass : user}
            setValue={input === "password" ? setPass : setUser}
            required
          />
        ))}

        <Button type="submit" variant="contained">
          Login
        </Button>
        {error && <Typography color="error">{error}</Typography>}
      </form>
    </div>
  );
}
