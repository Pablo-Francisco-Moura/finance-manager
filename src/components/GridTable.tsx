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
  ORDERS_BY,
  TABLE_COLUMNS,
  TRANSACTIONS_DATA,
  INITIAL_SEARCH_VALUES,
  ROWS_PER_PAGE_OPTIONS,
  TABLE_COLUMNS_TO_SORT,
} from "@/constants/dashboard";
import { Search } from "@/components/Search";
import { useFilterStore } from "@/store/filterStore";
import { getColumnValue } from "@/utils/getColumnValue";
import { TypeValueSearch } from "@/types/search";
import { useEffect, useState } from "react";
import { TypeOrderBy, TypeRowsPerPage } from "@/types/dashoard";

export function GridTable() {
  const { fromDate, toDate, noTransactionTypes } = useFilterStore();

  const [page, setPage] = useState(0);
  const [orderBy, setOrderByState] = useState<TypeOrderBy | undefined>(
    undefined
  );
  const [valueSearch, setValueSearch] = useState<TypeValueSearch>(
    INITIAL_SEARCH_VALUES
  );
  const [rowsPerPage, setRowsPerPage] = useState<TypeRowsPerPage>(10);
  const [transactions, setTransactions] = useState(TRANSACTIONS_DATA);

  const setOrderBy = (order: TypeOrderBy) => {
    setOrderByState(order);
    localStorage.setItem("orderBy", JSON.stringify(order));
  };

  const applyFilters = () => {
    let filteredTransactions = [...TRANSACTIONS_DATA];

    // Filter by from date.
    if (fromDate) {
      const from = new Date(fromDate).getTime();
      filteredTransactions = filteredTransactions.filter((t) => t.date >= from);
    }

    // Filter by to date.
    if (toDate) {
      const to = new Date(toDate).getTime();
      filteredTransactions = filteredTransactions.filter((t) => t.date <= to);
    }

    // Filter by no transaction types.
    if (noTransactionTypes && noTransactionTypes.length > 0) {
      filteredTransactions = filteredTransactions.filter(
        (t) => !noTransactionTypes.includes(t.transaction_type)
      );
    }

    // Filter by search.
    filteredTransactions = filteredTransactions.filter((item) => {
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

    // Filter by order by.
    if (orderBy) {
      const column = TABLE_COLUMNS_TO_SORT.find(
        (c) => c.column === orderBy.column
      )?.key;
      if (column) {
        filteredTransactions = filteredTransactions.sort((a, b) => {
          const aValue = a[column as keyof typeof a];
          const bValue = b[column as keyof typeof b];

          if (aValue == null || bValue == null) return 0;

          if (orderBy.order === "ascending") {
            if (typeof aValue === "number" && typeof bValue === "number") {
              return aValue - bValue;
            }
            return aValue.toString().localeCompare(bValue.toString());
          } else {
            if (typeof aValue === "number" && typeof bValue === "number") {
              return bValue - aValue;
            }
            return bValue.toString().localeCompare(aValue.toString());
          }
        });
      }
    }

    setTransactions(filteredTransactions);
  };

  useEffect(() => {
    const storedOrderBy = localStorage.getItem("orderBy");
    if (storedOrderBy) {
      try {
        setOrderByState(JSON.parse(storedOrderBy));
      } catch {}
    }
  }, []);

  useEffect(() => {
    applyFilters();
    setPage(0);
  }, [fromDate, toDate, valueSearch, noTransactionTypes, orderBy]);

  const paginatedList = transactions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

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
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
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
                            setOrderBy({ order: o.order, column: column.label })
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
