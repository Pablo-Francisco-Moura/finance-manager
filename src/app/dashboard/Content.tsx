import {
  TRANSACTIONS_DATA,
  INITIAL_SEARCH_VALUES,
  TABLE_COLUMNS_TO_SORT,
} from "@/constants/dashboard";
import { Nav } from "./Nav";
import { Graphics } from "@/components/graphics";
import { GridTable } from "@/components/GridTable";
import { useNavStore } from "@/store/navStore";
import { useFilterStore } from "@/store/filterStore";
import { TypeValueSearch } from "@/types/search";
import { FinancialSummary } from "@/components/FinancialSummary";
import { CircularProgress } from "@mui/material";
import { useCallback, useEffect, useState } from "react";

export function Content() {
  const { subRoute } = useNavStore();
  const { orderBy, fromDate, toDate, noTransactionTypes } = useFilterStore();

  const [page, setPage] = useState(0);
  const [valueSearch, setValueSearch] = useState<TypeValueSearch>(
    INITIAL_SEARCH_VALUES
  );
  const [transactions, setTransactions] = useState(TRANSACTIONS_DATA);

  const applyFilters = useCallback(() => {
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
  }, [fromDate, toDate, noTransactionTypes, orderBy, valueSearch]);

  useEffect(() => {
    applyFilters();
    setPage(0);
  }, [applyFilters]);

  useEffect(() => {
    if (subRoute == "graphic") {
      setValueSearch(INITIAL_SEARCH_VALUES);
    }
  }, [subRoute]);

  return (
    <div
      style={{
        gap: "12px",
        flex: 1,
        width: "100%",
        height: "100%",
        display: "flex",
        overflow: "auto",
      }}
    >
      <FinancialSummary transactions={transactions} />
      <div
        style={{
          gap: "12px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Nav />
        {subRoute === "extract" ? (
          <GridTable
            page={page}
            orderBy={orderBy}
            setPage={setPage}
            valueSearch={valueSearch}
            transactions={transactions}
            setValueSearch={setValueSearch}
          />
        ) : subRoute === "graphic" ? (
          <Graphics transactions={transactions} />
        ) : (
          <div
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CircularProgress size={100} />
          </div>
        )}
      </div>
    </div>
  );
}
