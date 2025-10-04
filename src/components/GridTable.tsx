import {
  Paper,
  Table,
  TableRow,
  TableCell,
  TableBody,
  TableHead,
  TableContainer,
  TablePagination,
} from "@mui/material";
import {
  TABLE_COLUMNS,
  INITIAL_SEARCH_VALUES,
  FORMATTED_TRANSACTIONS,
  ROWS_PER_PAGE_OPTIONS,
} from "@/constants/dashboard";
import { Search } from "@/components/Search";
import { getColumnValue } from "@/utils/getColumnValue";
import { TypeValueSearch } from "@/types/search";
import { useEffect, useState } from "react";
import { TypeFormattedTransaction, TypeRowsPerPage } from "@/types/dashoard";

export function GridTable() {
  const [valueSearch, setValueSearch] = useState<TypeValueSearch>(
    INITIAL_SEARCH_VALUES
  );
  const [listSearched, setListSearched] = useState<TypeFormattedTransaction[]>(
    FORMATTED_TRANSACTIONS
  );
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState<TypeRowsPerPage>(10);

  const paginatedList = listSearched.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  useEffect(() => {
    setPage(0);
  }, [listSearched.length]);

  return (
    <TableContainer
      component={Paper}
      sx={{
        display: "flex",
        padding: "12px",
        borderRadius: "10px",
        flexDirection: "column",
      }}
    >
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
                    list={FORMATTED_TRANSACTIONS}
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
          {paginatedList.map((transaction, index) => (
            <TableRow key={index + page * rowsPerPage}>
              {TABLE_COLUMNS.map((column) => (
                <TableCell
                  key={`${column.label}-cell-${index + page * rowsPerPage}`}
                >
                  {getColumnValue({
                    index: index + page * rowsPerPage,
                    column: column.label,
                    transaction,
                  })}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        sx={{
          marginTop: "auto",
        }}
        page={page}
        count={listSearched.length}
        component="div"
        rowsPerPage={rowsPerPage}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
        onRowsPerPageChange={(e) => {
          const newRowsPerPage = parseInt(
            e.target.value,
            10
          ) as TypeRowsPerPage;
          setRowsPerPage(newRowsPerPage);
          setPage(0);
        }}
      />
    </TableContainer>
  );
}
