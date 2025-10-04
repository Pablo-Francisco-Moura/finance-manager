import { Modal, Box, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function Filters({ open, onClose }: Props) {
  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          p: "12px",
          top: "50%",
          left: "50%",
          width: "fit-content",
          bgcolor: "background.paper",
          position: "absolute",
          minWidth: "200px",
          maxWidth: "80vw",
          transform: "translate(-50%, -50%)",
          boxShadow: 24,
          overflowY: "auto",
          maxHeight: "80vh",
          borderRadius: "10px",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography color="textPrimary" variant="h6" component="h2">
            Filter Options
          </Typography>
          <IconButton color="error" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box></Box>
      </Box>
    </Modal>
  );
}
