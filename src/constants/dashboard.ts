import { TypeTransaction } from "@/types/dashoard";
import transactionsData from "@/json/transactions.json";

export const TRANSACTIONS: TypeTransaction[] = (
  transactionsData as TypeTransaction[]
).slice(0, 50);

export const TABLE_COLUMNS = [
  "N°",
  "Date",
  "Value",
  "Type",
  "Currency",
  "Account",
  "Industry",
  "State",
] as const;
