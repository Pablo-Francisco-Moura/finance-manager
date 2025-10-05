import { Box } from "@mui/material";
import { PieChart } from "./PieChart";
import { Scatterplot } from "./Scatterplot";
import { TypeTransaction } from "@/types/dashoard";
import { AccumulatedBalance } from "./AccumulatedBalance";

interface Props {
  transactions: TypeTransaction[];
}

export function Graphics({ transactions }: Props) {
  const filteredTransactions = transactions.slice(0, 10);

  return (
    <Box display="flex" flexDirection="column" gap={4}>
      <AccumulatedBalance transactions={filteredTransactions} />
      <Scatterplot transactions={filteredTransactions} />
      <PieChart transactions={filteredTransactions} />
    </Box>
  );
}
