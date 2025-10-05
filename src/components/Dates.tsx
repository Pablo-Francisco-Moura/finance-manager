import { useEffect } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useFilterStore } from "@/store/filterStore";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DATE_KEYS, FORMAT_DATE } from "@/constants/dashboard";
import dayjs from "dayjs";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";

export function Dates() {
  const { fromDate, toDate, setDates, loadFilters } = useFilterStore();

  useEffect(() => {
    loadFilters();
  }, [loadFilters]);

  const dates = {
    from: fromDate ? dayjs(fromDate) : null,
    to: toDate ? dayjs(toDate) : null,
  };

  const focusedFrom = dates.from !== null;
  const focusedColorFrom = focusedFrom ? "primary.main" : undefined;

  const focusedTo = dates.to !== null;
  const focusedColorTo = focusedTo ? "primary.main" : undefined;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div style={{ display: "flex", gap: "12px" }}>
        {DATE_KEYS.map((date) => (
          <DatePicker
            key={date}
            sx={{
              ".MuiPickersOutlinedInput-notchedOutline": {
                borderColor:
                  date === "from" ? focusedColorFrom : focusedColorTo,
                borderWidth: (date === "from" ? focusedFrom : focusedTo)
                  ? 2
                  : undefined,
              },
              ".MuiFormLabel-root": {
                color: date === "from" ? focusedColorFrom : focusedColorTo,
              },
            }}
            label={date === "from" ? "From" : "To"}
            value={date === "from" ? dates.from : dates.to}
            format={FORMAT_DATE}
            onChange={(newValue) => {
              const isoValue = newValue ? newValue.toISOString() : null;
              if (date === "from") {
                if (toDate && newValue && newValue.isAfter(dayjs(toDate))) {
                  return;
                }
                setDates(isoValue, toDate);
              } else {
                if (
                  fromDate &&
                  newValue &&
                  newValue.isBefore(dayjs(fromDate))
                ) {
                  return;
                }
                setDates(fromDate, isoValue);
              }
            }}
            minDate={date === "to" && fromDate ? dayjs(fromDate) : undefined}
            maxDate={date === "from" && toDate ? dayjs(toDate) : undefined}
            slotProps={{
              textField: {
                InputProps: {
                  endAdornment: (date === "from" ? dates.from : dates.to) ? (
                    <IconButton
                      size="small"
                      onClick={() => {
                        if (date === "from") {
                          setDates(null, toDate);
                        } else {
                          setDates(fromDate, null);
                        }
                      }}
                    >
                      <CloseIcon color="error" fontSize="small" />
                    </IconButton>
                  ) : null,
                },
              },
            }}
          />
        ))}
      </div>
    </LocalizationProvider>
  );
}
