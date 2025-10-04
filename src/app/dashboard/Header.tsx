import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useState, useEffect } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs, { Dayjs } from "dayjs";

type TypeDates = {
  from: Dayjs | null;
  to: Dayjs | null;
};

export function Header() {
  const [dates, setDates] = useState<TypeDates>({ from: null, to: null });

  useEffect(() => {
    const storedFrom = localStorage.getItem("from-date");
    const storedTo = localStorage.getItem("to-date");
    if (storedFrom) {
      setDates((prev) => ({ ...prev, from: dayjs(storedFrom) }));
    }
    if (storedTo) {
      setDates((prev) => ({ ...prev, to: dayjs(storedTo) }));
    }
  }, []);

  useEffect(() => {
    if (dates.from) {
      localStorage.setItem("from-date", dates.from.toISOString());
    }
    if (dates.to) {
      localStorage.setItem("to-date", dates.to.toISOString());
    }
  }, [dates]);

  const focusedFrom = dates.from !== null;
  const focusedColorFrom = focusedFrom ? "primary.main" : undefined;

  const focusedTo = dates.to !== null;
  const focusedColorTo = focusedTo ? "primary.main" : undefined;

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div style={{ display: "flex", gap: "12px" }}>
        <DatePicker
          sx={{
            ".MuiPickersOutlinedInput-notchedOutline": {
              borderColor: focusedColorFrom,
              borderWidth: focusedFrom ? 2 : undefined,
            },
            ".MuiFormLabel-root": {
              color: focusedColorFrom,
            },
          }}
          label="From"
          value={dates.from}
          onChange={(newValue) =>
            setDates((prev) => ({ ...prev, from: newValue }))
          }
        />
        <DatePicker
          sx={{
            ".MuiPickersOutlinedInput-notchedOutline": {
              borderColor: focusedColorTo,
              borderWidth: focusedTo ? 2 : undefined,
            },
            ".MuiFormLabel-root": {
              color: focusedColorTo,
            },
          }}
          label="To"
          value={dates.to}
          onChange={(newValue) =>
            setDates((prev) => ({ ...prev, to: newValue }))
          }
        />
      </div>
    </LocalizationProvider>
  );
}
