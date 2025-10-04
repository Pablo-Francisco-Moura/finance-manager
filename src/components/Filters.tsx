import { Dates } from "./Dates";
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
          gap: "12px",
          display: "flex",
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
          alignItems: "center",
          borderRadius: "10px",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flex: 1,
            width: "100%",
          }}
        >
          <Typography color="textPrimary" variant="h5" component="h2">
            Filter Options
          </Typography>
          <IconButton color="error" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box>
          <Dates />
        </Box>
      </Box>
    </Modal>
  );
}
