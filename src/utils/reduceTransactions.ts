import { TypeTransaction } from "@/types/dashoard";

export const reduceTransactions = (
  transactions: TypeTransaction[],
  maxPoints: number
) => {
  const n = transactions.length;
  if (n <= maxPoints) return transactions;
  // Always includes the first and last.
  const step = (n - 1) / (maxPoints - 1);
  const reduced: TypeTransaction[] = [];
  for (let i = 0; i < maxPoints; i++) {
    const idx = Math.round(i * step);
    reduced.push(transactions[idx]);
  }
  return reduced;
};
