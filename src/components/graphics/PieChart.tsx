import { TypeTransaction } from "@/types/dashoard";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

interface Props {
  transactions: TypeTransaction[];
}

export function PieChart({ transactions }: Props) {
  // Pie chart: distribution of transaction types.
  const totalRevenues = transactions.filter(
    (t) => t.transaction_type === "deposit"
  ).length;
  const totalExpenses = transactions.filter(
    (t) => t.transaction_type === "withdraw"
  ).length;

  const options = {
    chart: { type: "pie" },
    title: {
      text: `Distribution of Transaction Types (points: ${transactions.length})`,
    },
    series: [
      {
        name: "Transactions",
        colorByPoint: true,
        data: [
          { name: "Revenues", y: totalRevenues, color: "#19d23eff" },
          { name: "Expenses", y: totalExpenses, color: "#d32f2f" },
        ],
      },
    ],
  };

  return <HighchartsReact highcharts={Highcharts} options={options} />;
}
