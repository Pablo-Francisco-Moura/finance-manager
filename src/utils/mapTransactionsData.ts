import { formatNumberFromCents } from "./formatNumberFromCents";
import { TypeFormattedTransaction, TypeTransaction } from "@/types/dashoard";

export const mapTransactionsData = (
  transactions: TypeTransaction[]
): TypeFormattedTransaction[] => {
  return transactions.map((transaction) => {
    return {
      ...transaction,
      date: new Date(transaction.date).toLocaleDateString(),
      amount: formatNumberFromCents(Number(transaction.amount)),
    };
  });
};
