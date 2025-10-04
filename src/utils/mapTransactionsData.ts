import { TypeTransaction } from "@/types/dashoard";
import { formatNumberFromCents } from "./formatNumberFromCents";
import dayjs from "dayjs";

export const mapTransactionsData = (
  transactions: TypeTransaction[]
): TypeTransaction[] => {
  return transactions.map((transaction) => {
    return {
      ...transaction,
      formattedDate: dayjs(transaction.date).format("MM/DD/YYYY"),
      formattedAmount: formatNumberFromCents(Number(transaction.amount)),
    };
  });
};
