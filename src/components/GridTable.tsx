import {
  Paper,
  Table,
  TableRow,
  TableCell,
  TableBody,
  TableHead,
  IconButton,
  TableContainer,
  TablePagination,
} from "@mui/material";
import {
  TypeOrderBy,
  TypeRowsPerPage,
  TypeTransaction,
} from "@/types/dashoard";
import {
  ORDERS_BY,
  TABLE_COLUMNS,
  TRANSACTIONS_DATA,
  ROWS_PER_PAGE_OPTIONS,
} from "@/constants/dashboard";
import { Search } from "@/components/Search";
import { useState } from "react";
import { useFilterStore } from "@/store/filterStore";
import { getColumnValue } from "@/utils/getColumnValue";
import { TypeSetValueSearch, TypeValueSearch } from "@/types/search";

interface Props {
  page: number;
  orderBy: TypeOrderBy | undefined;
  valueSearch: TypeValueSearch;
  transactions: TypeTransaction[];
  setPage: (update: number) => void;
  setValueSearch: TypeSetValueSearch;
}

export function GridTable({
  page,
  setPage,
  orderBy,
  valueSearch,
  transactions,
  setValueSearch,
}: Props) {
  const { setOrderBy } = useFilterStore();

  const [rowsPerPage, setRowsPerPage] = useState<TypeRowsPerPage>(10);

  const paginatedList = transactions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <TableContainer
      component={Paper}
      sx={{
        flex: 1,
        display: "flex",
        padding: "12px",
        borderRadius: "10px",
        flexDirection: "column",
      }}
    >
      <Table
        sx={{
          overflowY: "auto",
        }}
      >
        <TableHead>
          <TableRow>
            {TABLE_COLUMNS.map((column) => (
              <TableCell key={`${column.label}-header`}>
                <div
                  style={{
                    gap: "12px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <span>{column.label}</span>

                  {column.searchBy ? (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      {ORDERS_BY.map((o) => (
                        <IconButton
                          key={o.order}
                          onClick={() =>
                            setOrderBy(
                              { order: o.order, column: column.label },
                              true
                            )
                          }
                        >
                          <o.icon
                            fontSize={
                              orderBy?.order === o.order &&
                              orderBy?.column === column.label
                                ? "large"
                                : "medium"
                            }
                            color={
                              orderBy?.order === o.order &&
                              orderBy?.column === column.label
                                ? "primary"
                                : undefined
                            }
                          />
                        </IconButton>
                      ))}
                    </div>
                  ) : null}
                </div>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableHead>
          <TableRow>
            {TABLE_COLUMNS.map((column) => (
              <TableCell key={`${column.label}-search`}>
                {column.searchBy ? (
                  <Search
                    list={TRANSACTIONS_DATA}
                    searchBy={column.searchBy}
                    placeholder={`Search ${column.label}`}
                    valueSearch={valueSearch}
                    setValueSearch={setValueSearch}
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
          minHeight: "60px",
          maxHeight: "60px",
          marginTop: "auto",
        }}
        page={page}
        count={transactions.length}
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
