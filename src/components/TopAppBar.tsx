"use client";
import { useAuth } from "../app/context/AuthContext";
import { useRouter } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import LogoutIcon from "@mui/icons-material/Logout";
import Typography from "@mui/material/Typography";

export default function TopAppBar() {
  const { logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Finance Manager
        </Typography>

        <Button
          sx={{ gap: "10px" }}
          color="inherit"
          variant="contained"
          onClick={handleLogout}
        >
          <LogoutIcon color="primary" />
          <Typography color="primary" fontWeight="fontWeightBold">
            Logout
          </Typography>
        </Button>
      </Toolbar>
    </AppBar>
  );
}
