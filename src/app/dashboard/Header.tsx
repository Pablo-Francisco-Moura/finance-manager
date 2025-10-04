import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useState, useEffect } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DATE_KEYS, INITIAL_DATES } from "@/constants/dashboard";
import dayjs from "dayjs";
import { TypeDates } from "@/types/dashoard";

export function Header() {
  const [dates, setDates] = useState<TypeDates>(INITIAL_DATES);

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
            onChange={(newValue) =>
              setDates((prev) =>
                date === "from"
                  ? { ...prev, from: newValue }
                  : { ...prev, to: newValue }
              )
            }
          />
        ))}
      </div>
    </LocalizationProvider>
  );
}
