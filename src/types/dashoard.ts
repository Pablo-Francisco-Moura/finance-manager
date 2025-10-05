import { ROWS_PER_PAGE_OPTIONS } from "@/constants/dashboard";

export type TypeTransaction = {
  date: number;
  state: string;
  amount: number;
  account: string;
  industry: string;
  currency: string;
  formattedDate: string;
  formattedAmount: string;
  transaction_type: string;
};

export type TypeTableColumn = {
  label: string;
  searchBy?: keyof TypeTransaction;
};

export type TypeTableColumnToSort = {
  column: string;
  key: keyof TypeTransaction;
};

export type TypeRowsPerPage = (typeof ROWS_PER_PAGE_OPTIONS)[number];

export type TypeHasFilter = {
  filter: string;
  value: string;
  remover: () => void;
};

export type TypeOrder = "ascending" | "descending";

export type TypeOrderBy = {
  order: TypeOrder;
  column: string;
};

export type TypeRawTransaction = {
  date: number;
  state: string;
  amount: string;
  account: string;
  industry: string;
  currency: string;
  transaction_type: string;
};
