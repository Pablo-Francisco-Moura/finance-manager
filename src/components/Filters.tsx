import { FILTERS } from "@/constants/dashboard";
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
            flex: 1,
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid #ccc",
          }}
        >
          <Typography color="textPrimary" variant="h5" component="h2">
            Filter Options
          </Typography>
          <IconButton color="error" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box
          sx={{
            gap: "12px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {FILTERS.map((filter) => (
            <Box
              key={filter.name}
              sx={{
                gap: "12px",
                border: "1px solid #ccc",
                display: "flex",
                padding: "12px",
                flexDirection: "column",
                borderRadius: "10px",
              }}
            >
              <Typography color="textPrimary">{filter.name}</Typography>
              {<filter.component />}
            </Box>
          ))}
        </Box>
      </Box>
    </Modal>
  );
}
