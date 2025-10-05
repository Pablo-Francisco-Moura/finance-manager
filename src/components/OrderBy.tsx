import {
  Select,
  MenuItem,
  IconButton,
  InputLabel,
  FormControl,
} from "@mui/material";
import { TypeOrderBy } from "@/types/dashoard";
import { useFilterStore } from "@/store/filterStore";
import { ORDERS_BY, TABLE_COLUMNS_TO_SORT } from "@/constants/dashboard";
import CloseIcon from "@mui/icons-material/Close";

export function OrderBy() {
  const { orderBy, setOrderBy } = useFilterStore();

  return (
    <div
      style={{
        gap: "12px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <FormControl
        sx={{
          ".MuiFormLabel-root": {
            color: orderBy?.column ? "primary.main" : undefined,
          },
          ".MuiOutlinedInput-notchedOutline": {
            borderColor: orderBy?.column ? "primary.main" : undefined,
            borderWidth: orderBy?.column ? 2 : undefined,
          },
        }}
        fullWidth
      >
        <InputLabel id="order-by-select-label">{"Order By"}</InputLabel>
        <Select
          sx={{ flex: 1 }}
          label="Order By"
          value={orderBy?.column || ""}
          labelId="order-by-select-label"
          onChange={(e) => {
            const newOrderBy: TypeOrderBy = {
              order: orderBy?.order || "descending",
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
      {orderBy && (
        <IconButton>
          <CloseIcon color="error" onClick={() => setOrderBy(undefined)} />
        </IconButton>
      )}
    </div>
  );
}
