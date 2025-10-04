import { mapTransactionsData } from "@/utils/mapTransactionsData";
import { TypeTableColumn, TypeTransaction } from "@/types/dashoard";
import transactionsData from "@/json/transactions.json";

export const TRANSACTIONS: TypeTransaction[] =
  transactionsData as TypeTransaction[];

export const FORMATTED_TRANSACTIONS = mapTransactionsData(
  transactionsData as TypeTransaction[]
);

export const TABLE_COLUMNS: TypeTableColumn[] = [
  { label: "N°" },
  { label: "Date", searchBy: "date" },
  { label: "Value", searchBy: "amount" },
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

export const INITIAL_DATES = {
  from: null,
  to: null,
};
