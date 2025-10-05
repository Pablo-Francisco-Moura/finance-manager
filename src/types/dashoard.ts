import { ROWS_PER_PAGE_OPTIONS } from "@/constants/dashboard";

export type TypeTransaction = {
  date: number;
  state: string;
  amount: string;
  account: string;
  industry: string;
  currency: string;
  formattedDate: string;
  formattedAmount: string;
  transaction_type: "deposit" | "withdraw";
};

export type TypeTableColumn = { label: string; searchBy?: string };

export type TypeRowsPerPage = (typeof ROWS_PER_PAGE_OPTIONS)[number];

export type TypeHasFilter = {
  filter: string;
  value: string;
  remover: () => void;
};
