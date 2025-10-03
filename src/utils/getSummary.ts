import { TypeTransaction } from "@/types/dashoard";
import { parseAmountToCents } from "./parseAmountToCents";

export function getSummary(transactions: TypeTransaction[]) {
  const init = { revenues: 0, despesas: 0, pending: 0, totalBalance: 0 };
  const now = Date.now();

  return transactions.reduce((acc, tx) => {
    const cents = parseAmountToCents(tx.amount);

    // Future transactions count as pending.
    if (tx.date > now) {
      acc.pending += cents;
      return acc;
    }

    switch (tx.transaction_type) {
      case "deposit":
        acc.revenues += cents;
        acc.totalBalance += cents;
        break;
      case "withdraw":
        acc.despesas += cents;
        acc.totalBalance -= cents;
        break;
    }
    return acc;
  }, init);
}
