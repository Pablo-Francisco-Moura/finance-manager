import { TypeTransaction } from "@/types/dashoard";
import { InputAdornment, TextField, Tooltip } from "@mui/material";
import { TypeSetValueSearch, TypeValueSearch } from "@/types/search";
import { useState, useEffect, ChangeEvent, useRef } from "react";
import HelpIcon from "@mui/icons-material/Help";
import SearchIcon from "@mui/icons-material/Search";

interface Props {
  list: TypeTransaction[];
  searchBy: string;
  placeholder: string;
  valueSearch: TypeValueSearch;
  setValueSearch: TypeSetValueSearch;
}

export function Search({
  list,
  searchBy,
  placeholder,
  valueSearch,
  setValueSearch,
}: Props) {
  const lastFilteredRef = useRef<TypeTransaction[]>([]);

  const [error, setError] = useState(false);

  const inputValue = valueSearch[searchBy] || "";

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    setValueSearch({
      ...valueSearch,
      [searchBy]: value,
    });
  };

  useEffect(() => {
    const filtered = list.filter((item) => {
      return Object.entries(valueSearch).every(([key, searchValue]) => {
        if (!searchValue) return true;
        const itemValue = item?.[key as keyof typeof item];
        if (itemValue == null) return false;
        return itemValue
          .toString()
          .toLowerCase()
          .includes(searchValue.toLowerCase());
      });
    });

    setError(inputValue.length > 0 && filtered.length === 0);

    if (JSON.stringify(lastFilteredRef.current) !== JSON.stringify(filtered)) {
      lastFilteredRef.current = filtered;
    }
  }, [list, valueSearch, inputValue.length]);

  return (
    <TextField
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "50px",
        },
      }}
      value={inputValue}
      error={error}
      focused={inputValue.length > 0 || error ? true : undefined}
      variant="outlined"
      onChange={handleSearch}
      disabled={list.length === 0}
      slotProps={{
        input: {
          startAdornment: searchBy ? (
            <InputAdornment position="start">
              <SearchIcon
                color={
                  error
                    ? "error"
                    : inputValue.length > 0
                    ? "primary"
                    : "inherit"
                }
              />
            </InputAdornment>
          ) : null,
          endAdornment: error ? (
            <Tooltip arrow title="No results found!">
              <HelpIcon color="error" />
            </Tooltip>
          ) : null,
        },
      }}
      placeholder={placeholder}
    />
  );
}
