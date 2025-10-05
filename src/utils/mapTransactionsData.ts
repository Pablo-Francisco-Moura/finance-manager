import { FORMAT_DATE } from "@/constants/dashboard";
import { TypeTransaction } from "@/types/dashoard";
import { formatNumberFromCents } from "./formatNumberFromCents";
import dayjs from "dayjs";

export const mapTransactionsData = (
  transactions: TypeTransaction[]
): TypeTransaction[] => {
  return transactions
    .slice()
    .sort((a, b) => a.date - b.date)
    .map((transaction) => {
      return {
        ...transaction,
        formattedDate: dayjs(transaction.date).format(FORMAT_DATE),
        formattedAmount: formatNumberFromCents(Number(transaction.amount)),
      };
    });
};
