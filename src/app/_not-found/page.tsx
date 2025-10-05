import { Button } from "@mui/material";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div
      style={{
        gap: 16,
        display: "flex",
        marginTop: 64,
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div>Page not found</div>

      <Button
        variant="contained"
        color="primary"
        onClick={() => router.push("/dashboard")}
      >
        Go to Dashboard
      </Button>
    </div>
  );
}
