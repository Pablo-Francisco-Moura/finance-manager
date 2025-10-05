import { FORMAT_DATE } from "@/constants/dashboard";
import { TypeTransaction } from "@/types/dashoard";
import { formatAmountFromCents, formatAmountToCents } from "./formatAmount";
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
        amount: formatAmountToCents(Number(transaction.amount)),
        formattedDate: dayjs(transaction.date).format(FORMAT_DATE),
        formattedAmount: formatAmountFromCents(Number(transaction.amount)),
      };
    });
};
