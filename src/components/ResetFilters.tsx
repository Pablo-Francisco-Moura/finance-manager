import { Button } from "@mui/material";
import { useFilterStore } from "@/store/filterStore";
import { useEffect, useState } from "react";

export function ResetFilters() {
  const {
    toDate,
    orderBy,
    fromDate,
    setDates,
    setOrderBy,
    noTransactionTypes,
    setNoTransactionTypes,
  } = useFilterStore();

  const [hasFilters, setHasFilters] = useState(false);

  const resetFilters = () => {
    setDates(null, null);
    setNoTransactionTypes([]);
    setOrderBy(undefined);
  };

  useEffect(() => {
    let has = false;

    if (fromDate || toDate) {
      has = true;
    }

    if (noTransactionTypes && noTransactionTypes.length > 0) {
      has = true;
    }

    if (orderBy && orderBy.column !== "") {
      has = true;
    }

    setHasFilters(has);
  }, [fromDate, toDate, noTransactionTypes, orderBy]);

  return hasFilters ? (
    <Button variant="contained" onClick={resetFilters}>
      Reset
    </Button>
  ) : null;
}
