import { useFilterStore } from "@/store/filterStore";
import { useEffect, useState } from "react";
import { Box, Button, Icon, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FilterListIcon from "@mui/icons-material/FilterList";
import dayjs from "dayjs";

type TypeHasFilter = { filter: string; value: string; remover: () => void };

interface Props {
  openFilters: boolean;
  setOpenFilters: (open: boolean) => void;
}

export function Header({ openFilters, setOpenFilters }: Props) {
  const { fromDate, toDate, loadFilters, setDates } = useFilterStore();

  const [hasFilters, setHasFilters] = useState<TypeHasFilter[]>([]);

  useEffect(() => {
    loadFilters();
  }, [loadFilters]);

  useEffect(() => {
    let updatedHasFilters: TypeHasFilter[] = [];

    if (fromDate) {
      updatedHasFilters.push({
        filter: "From",
        value: fromDate,
        remover: () => setDates(null, toDate),
      });
    } else {
      updatedHasFilters = updatedHasFilters.filter((i) => i.filter !== "From");
    }

    if (toDate) {
      updatedHasFilters.push({
        filter: "To",
        value: toDate,
        remover: () => setDates(fromDate, null),
      });
    } else {
      updatedHasFilters = updatedHasFilters.filter((i) => i.filter !== "To");
    }
    setHasFilters(updatedHasFilters);
  }, [fromDate, toDate]);

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        padding: "12px",
        borderRadius: "10px",
        justifyContent: "space-between",
        backgroundColor: "#fff",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {hasFilters.map((i) => (
          <Box
            key={i.filter}
            sx={{
              gap: "5px",
              pl: "8px",
              display: "flex",
              alignItems: "center",
              borderColor: "primary.main",
              borderWidth: 1,
              borderStyle: "solid",
              borderRadius: "4px",
            }}
          >
            <Typography color="text.primary" align="center">
              {`${i.filter}: ${dayjs(i.value).format("DD/MM/YYYY")}`}
              <IconButton>
                <CloseIcon color="error" onClick={i.remover} />
              </IconButton>
            </Typography>
          </Box>
        ))}
      </Box>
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
