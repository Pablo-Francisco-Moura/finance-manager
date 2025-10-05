import { Box } from "@mui/material";
import { PieChart } from "./PieChart";
import { Scatterplot } from "./Scatterplot";
import { TypeTransaction } from "@/types/dashoard";

interface Props {
  transactions: TypeTransaction[];
}

export function Graphics({ transactions }: Props) {
  return (
    <Box display="flex" flexDirection="column" gap={4}>
      <Scatterplot transactions={transactions} />
      <PieChart transactions={transactions} />
    </Box>
  );
}
