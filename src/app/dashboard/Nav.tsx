import { NAVS } from "@/constants/dashboard";
import { Button } from "@mui/material";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useNavStore } from "@/store/navStore";

export function Nav() {
  const router = useRouter();
  const { loadSubRoute, subRoute, setSubRoute } = useNavStore();

  useEffect(() => {
    loadSubRoute();
  }, [loadSubRoute]);

  useEffect(() => {
    if (subRoute) {
    } else {
      const defaultNav = "extract";
      setSubRoute(defaultNav);
    }
  }, [subRoute, setSubRoute, router]);

  return (
    <div
      style={{
        gap: "12px",
        display: "flex",
        alignItems: "center",
        padding: "0 12px",
        backgroundColor: "#fff",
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
            borderColor: nav === subRoute ? "primary.main" : "transparent",
            color: nav === subRoute ? "primary.main" : "text.primary",
            fontWeight: nav === subRoute ? "bold" : "normal",
            backgroundColor: nav === subRoute ? "#f5f5f5" : undefined,
          }}
          key={nav}
          onClick={() => setSubRoute(nav)}
        >
          {`Financial ${nav}`}
        </Button>
      ))}
    </div>
  );
}
