import { Dates } from "@/components/Dates";
import { TransactionTypes } from "@/components/TransactionTypes";
import { mapTransactionsData } from "@/utils/mapTransactionsData";
import { TypeTableColumn, TypeTransaction } from "@/types/dashoard";
import transactionsData from "@/json/transactions.json";

export const FORMAT_DATE = "DD/MM/YYYY";

export const TRANSACTIONS_DATA = mapTransactionsData(
  transactionsData as TypeTransaction[]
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
] as const;
