import { FILTERS } from "@/constants/dashboard";
import { useFilterStore } from "@/store/filterStore";
import { Modal, Box, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function Filters({ open, onClose }: Props) {
  const { fromDate, toDate, noTransactionTypes, orderBy } = useFilterStore();

  const getBorderColorByFilter = (filterName: string) => {
    switch (filterName) {
      case "Date":
        return fromDate || toDate ? "primary.main" : undefined;
      case "Transaction Types":
        return noTransactionTypes && noTransactionTypes.length > 0
          ? "primary.main"
          : undefined;
      case "Order By":
        return orderBy ? "primary.main" : undefined;
      default:
        return undefined;
    }
  };

  const getColorFilterName = (filterName: string) => {
    switch (filterName) {
      case "Date":
        return fromDate || toDate ? "primary.main" : "text.primary";
      case "Transaction Types":
        return noTransactionTypes && noTransactionTypes.length > 0
          ? "primary.main"
          : "text.primary";
      case "Order By":
        return orderBy ? "primary.main" : "text.primary";
      default:
        return "text.primary";
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          p: "20px",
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
                display: "flex",
                padding: "12px",
                borderWidth: "1px",
                borderColor: getBorderColorByFilter(filter.name),
                borderStyle: "solid",
                borderRadius: "10px",
                flexDirection: "column",
              }}
            >
              <Typography color={getColorFilterName(filter.name)}>
                {filter.name}
              </Typography>
              {<filter.component />}
            </Box>
          ))}
        </Box>
      </Box>
    </Modal>
  );
}
