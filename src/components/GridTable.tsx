import {
  Table,
  Paper,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TableContainer,
} from "@mui/material";
import {
  TRANSACTIONS,
  TABLE_COLUMNS,
  INITIAL_SEARCH_VALUES,
} from "@/constants/dashboard";
import { Search } from "@/components/Search";
import { useState } from "react";
import { getColumnValue } from "@/utils/getColumnValue";
import { TypeValueSearch } from "@/types/search";
import { TypeTransaction } from "@/types/dashoard";

export function GridTable() {
  const [valueSearch, setValueSearch] = useState<TypeValueSearch>(
    INITIAL_SEARCH_VALUES
  );
  const [listSearched, setListSearched] =
    useState<TypeTransaction[]>(TRANSACTIONS);

  return (
    <TableContainer component={Paper} sx={{ padding: "12px" }}>
      <Table>
        <TableHead>
          <TableRow>
            {TABLE_COLUMNS.map((column) => (
              <TableCell key={`${column.label}-header`}>
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableHead>
          <TableRow>
            {TABLE_COLUMNS.map((column) => (
              <TableCell key={`${column}-search`}>
                {column.searchBy ? (
                  <Search
                    list={TRANSACTIONS}
                    searchBy={column.searchBy}
                    placeholder={`Search ${column.label}`}
                    valueSearch={valueSearch}
                    setValueSearch={setValueSearch}
                    setListSearched={setListSearched}
                  />
                ) : null}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {listSearched.map((transaction, index) => (
            <TableRow key={index}>
              {TABLE_COLUMNS.map((column) => (
                <TableCell key={`${column.label}-cell-${index}`}>
                  {getColumnValue({ index, column: column.label, transaction })}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
