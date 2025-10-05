import { TypeTransaction } from "@/types/dashoard";

export const getSummary = (transactions: TypeTransaction[]) => {
  const init = { revenues: 0, expenses: 0, pending: 0, totalBalance: 0 };
  const now = Date.now();

  const summary = transactions.reduce((acc, tx) => {
    // Future transactions count as pending.
    if (tx.date > now) {
      acc.pending += tx.amount;
      return acc;
    }

    switch (tx.transaction_type) {
      case "deposit":
        acc.revenues += tx.amount;
        acc.totalBalance += tx.amount;
        break;
      case "withdraw":
        acc.expenses += tx.amount;
        acc.totalBalance -= tx.amount;
        break;
    }
    return acc;
  }, init);

  return summary;
};
