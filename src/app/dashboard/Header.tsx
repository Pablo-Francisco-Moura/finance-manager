import { FORMAT_DATE } from "@/constants/dashboard";
import { ResetFilters } from "@/components/ResetFilters";
import { TypeHasFilter } from "@/types/dashoard";
import { useFilterStore } from "@/store/filterStore";
import { useEffect, useState } from "react";
import { Box, Button, Icon, IconButton, Typography } from "@mui/material";
import dayjs from "dayjs";
import CloseIcon from "@mui/icons-material/Close";
import FilterListIcon from "@mui/icons-material/FilterList";

interface Props {
  openFilters: boolean;
  setOpenFilters: (open: boolean) => void;
}

export function Header({ openFilters, setOpenFilters }: Props) {
  const {
    toDate,
    orderBy,
    setDates,
    fromDate,
    setOrderBy,
    loadFilters,
    noTransactionTypes,
    setNoTransactionTypes,
  } = useFilterStore();

  const [hasFilters, setHasFilters] = useState<TypeHasFilter[]>([]);

  useEffect(() => {
    loadFilters();
  }, [loadFilters]);

  useEffect(() => {
    let updatedHasFilters: TypeHasFilter[] = [];

    if (fromDate) {
      updatedHasFilters.push({
        filter: "from",
        value: `From: ${dayjs(fromDate).format(FORMAT_DATE)}`,
        remover: () => setDates(null, toDate),
      });
    } else {
      updatedHasFilters = updatedHasFilters.filter((i) => i.filter !== "from");
    }

    if (toDate) {
      updatedHasFilters.push({
        filter: "to",
        value: `To: ${dayjs(toDate).format(FORMAT_DATE)}`,
        remover: () => setDates(fromDate, null),
      });
    } else {
      updatedHasFilters = updatedHasFilters.filter((i) => i.filter !== "to");
    }

    if (noTransactionTypes && noTransactionTypes.length > 0) {
      noTransactionTypes.map((type) => {
        updatedHasFilters.push({
          filter: type,
          value: `no ${type.charAt(0).toUpperCase() + type.slice(1)}`,
          remover: () =>
            setNoTransactionTypes(noTransactionTypes.filter((t) => t !== type)),
        });
      });
    }

    if (orderBy && orderBy.column != "") {
      updatedHasFilters.push({
        filter: "orderBy",
        value: `${orderBy.column}: ${
          orderBy.order.charAt(0).toUpperCase() + orderBy.order.slice(1)
        }`,
        remover: () => setOrderBy(undefined),
      });
    }

    setHasFilters(updatedHasFilters);
  }, [
    toDate,
    orderBy,
    fromDate,
    setDates,
    setOrderBy,
    noTransactionTypes,
    setNoTransactionTypes,
  ]);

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
              {i.value}
              <IconButton>
                <CloseIcon color="error" onClick={i.remover} />
              </IconButton>
            </Typography>
          </Box>
        ))}
      </Box>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <ResetFilters />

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
      </div>
    </Box>
  );
}
