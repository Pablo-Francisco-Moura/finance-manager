import {
  TypeTableColumn,
  TypeRawTransaction,
  TypeTableColumnToSort,
} from "@/types/dashoard";
import { Dates } from "@/components/Dates";
import { OrderBy } from "@/components/OrderBy";
import { TransactionTypes } from "@/components/TransactionTypes";
import { mapTransactionsData } from "@/utils/mapTransactionsData";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import transactionsData from "@/json/transactions.json";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

export const FORMAT_DATE = "DD/MM/YYYY";

export const TRANSACTIONS_DATA = mapTransactionsData(
  transactionsData as TypeRawTransaction[]
);

export const TABLE_COLUMNS: TypeTableColumn[] = [
  { label: "N°" },
  { label: "Date", searchBy: "formattedDate" },
  { label: "Value", searchBy: "formattedAmount" },
  { label: "Type", searchBy: "transaction_type" },
  { label: "Currency", searchBy: "currency" },
  { label: "Account", searchBy: "account" },
  { label: "Industry", searchBy: "industry" },
  { label: "State", searchBy: "state" },
] as const;

export const INITIAL_SEARCH_VALUES = {
  "N°": "",
  date: "",
  amount: "",
  transaction_type: "",
  currency: "",
  account: "",
  industry: "",
  state: "",
};

export const ROWS_PER_PAGE_OPTIONS = [5, 10, 25, 50] as const;

export const DATE_KEYS = ["from", "to"] as const;

export const FILTERS = [
  { name: "Date", component: Dates },
  { name: "Transaction Types", component: TransactionTypes },
  {
    name: "Order By",
    component: OrderBy,
  },
] as const;

export const TABLE_COLUMNS_TO_SORT: TypeTableColumnToSort[] = [
  { column: "Date", key: "date" },
  { column: "Value", key: "formattedAmount" },
  { column: "Type", key: "transaction_type" },
  { column: "Currency", key: "currency" },
  { column: "Account", key: "account" },
  { column: "Industry", key: "industry" },
  { column: "State", key: "state" },
] as const;

export const ORDERS_BY = [
  {
    order: "ascending",
    icon: ArrowDropUpIcon,
  },
  {
    order: "descending",
    icon: ArrowDropDownIcon,
  },
] as const;

export const NAVS = ["extract", "graphic"] as const;

export const LIMIT_OPTIONS = [
  500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000,
] as const;
