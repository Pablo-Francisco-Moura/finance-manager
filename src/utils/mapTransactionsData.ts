import { TypeTransaction } from "@/types/dashoard";
import { formatNumberFromCents } from "./formatNumberFromCents";

export const mapTransactionsData = (
  transactions: TypeTransaction[]
): TypeTransaction[] => {
  return transactions.map((transaction) => {
    return {
      ...transaction,
      formattedDate: new Date(transaction.date).toLocaleDateString(),
      formattedAmount: formatNumberFromCents(Number(transaction.amount)),
    };
  });
};
