import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useState, useEffect } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs, { Dayjs } from "dayjs";

export function Header() {
  const [value, setValue] = useState<Dayjs | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("dashboard-date");
    if (stored) {
      setValue(dayjs(stored));
    }
  }, []);

  useEffect(() => {
    if (value) {
      localStorage.setItem("dashboard-date", value.toISOString());
    }
  }, [value]);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        sx={{ border: "1px solid red" }}
        label="Controlled picker"
        value={value}
        onChange={(newValue) => setValue(newValue)}
      />
    </LocalizationProvider>
  );
}
