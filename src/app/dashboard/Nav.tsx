import { NAVS } from "@/constants/dashboard";
import { Button } from "@mui/material";

export function Nav() {
  return (
    <div
      style={{
        gap: "12px",
        display: "flex",
        alignItems: "center",
        padding: "0 12px",
        backgroundColor: "#f5f5f5",
        height: "50px",
        borderRadius: "8px",
        justifyContent: "space-between",
      }}
    >
      {NAVS.map((nav) => (
        <Button
          sx={{
            flex: 1,
            borderBottom: "2px solid",
            borderColor: nav === "extract" ? "primary.main" : "transparent",
            color: nav === "extract" ? "primary.main" : "text.primary",
          }}
          key={nav}
        >
          {nav}
        </Button>
      ))}
    </div>
  );
}
