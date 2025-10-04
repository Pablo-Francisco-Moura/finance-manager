import { Dayjs } from "dayjs";
import { ROWS_PER_PAGE_OPTIONS } from "@/constants/dashboard";

export type TypeTransaction = {
  date: number;
  state: string;
  amount: string;
  account: string;
  industry: string;
  currency: string;
  transaction_type: "deposit" | "withdraw";
};

export type TypeFormattedTransaction = {
  date: string;
  state: string;
  amount: string;
  account: string;
  industry: string;
  currency: string;
  transaction_type: "deposit" | "withdraw";
};

export type TypeTableColumn = { label: string; searchBy?: string };

export type TypeRowsPerPage = (typeof ROWS_PER_PAGE_OPTIONS)[number];

export type TypeDates = {
  from: Dayjs | null;
  to: Dayjs | null;
};
