import { TypeTransaction } from "@/types/dashoard";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

interface Props {
  transactions: TypeTransaction[];
  containerWidth: number;
}

export function PieChart({ transactions, containerWidth }: Props) {
  // Pie chart: Distribution of transaction types.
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
    credits: { enabled: false },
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

  return (
    <HighchartsReact
      key={`pieChart-${containerWidth}`}
      options={options}
      highcharts={Highcharts}
      containerProps={{
        style: { minHeight: "450px", maxHeight: "35vh", borderRadius: "8px" },
      }}
    />
  );
}
