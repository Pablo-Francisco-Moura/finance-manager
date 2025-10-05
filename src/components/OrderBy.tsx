import {
  Select,
  MenuItem,
  IconButton,
  InputLabel,
  FormControl,
} from "@mui/material";
import { TypeOrderBy } from "@/types/dashoard";
import { useEffect, useState } from "react";
import { ORDERS_BY, TABLE_COLUMNS_TO_SORT } from "@/constants/dashboard";

export function OrderBy() {
  const [orderBy, setOrderByState] = useState<TypeOrderBy | undefined>(
    undefined
  );

  const setOrderBy = (order: TypeOrderBy) => {
    setOrderByState(order);
    localStorage.setItem("orderBy", JSON.stringify(order));
  };

  useEffect(() => {
    const storedOrderBy = localStorage.getItem("orderBy");
    if (storedOrderBy) {
      try {
        setOrderByState(JSON.parse(storedOrderBy));
      } catch {}
    }
  }, []);

  return (
    <div
      style={{
        gap: "12px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <FormControl fullWidth>
        <InputLabel id="order-by-select-label">{"Order By"}</InputLabel>
        <Select
          sx={{ flex: 1 }}
          label="Order By"
          value={orderBy?.column || ""}
          labelId="order-by-select-label"
          onChange={(e) => {
            const newOrderBy: TypeOrderBy = {
              order: orderBy?.order || "ascending",
              column: e.target.value,
            };

            setOrderBy(newOrderBy);
          }}
        >
          {TABLE_COLUMNS_TO_SORT.map((column) => (
            <MenuItem key={column.column} value={column.column}>
              {column.column}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {ORDERS_BY.map((o) => (
          <IconButton
            key={o.order}
            onClick={() => {
              const newOrderBy: TypeOrderBy = {
                order: o.order,
                column: orderBy?.column ?? "",
              };

              setOrderBy(newOrderBy);
            }}
          >
            <o.icon
              color={orderBy?.order === o.order ? "primary" : undefined}
              fontSize={orderBy?.order === o.order ? "large" : "medium"}
            />
          </IconButton>
        ))}
      </div>
    </div>
  );
}
