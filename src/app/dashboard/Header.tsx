import { Box, Button, Icon } from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";

interface Props {
  openFilters: boolean;
  setOpenFilters: (open: boolean) => void;
}

export function Header({ openFilters, setOpenFilters }: Props) {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        padding: "12px",
        borderRadius: "10px",
        justifyContent: "flex-end",
        backgroundColor: "#fff",
      }}
    >
      <Button
        variant="contained"
        endIcon={
          <Icon>
            <FilterListIcon />
          </Icon>
        }
        onClick={() => setOpenFilters(!openFilters)}
      >
        Filters
      </Button>
    </Box>
  );
}
