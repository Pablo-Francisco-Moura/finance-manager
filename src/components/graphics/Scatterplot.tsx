import { useRef } from "react";
import { TypeTransaction } from "@/types/dashoard";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

interface Props {
  transactions: TypeTransaction[];
  containerWidth: number;
}

function reduceTransactions(
  transactions: TypeTransaction[],
  maxPoints: number
) {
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
}

export function Scatterplot({ transactions, containerWidth }: Props) {
  const chartRef = useRef<any>(null);

  const MAX_POINTS = 1000;

  // Sort by date to ensure temporal integrity.
  const sortedTransactions = transactions
    .slice()
    .sort((a, b) => a.date - b.date);
  const filteredTransactions = reduceTransactions(
    sortedTransactions,
    MAX_POINTS
  );

  // Scatterplot: each record is a point, x = date.
  const options = {
    chart: { type: "scatter", zoomType: "x" },
    title: {
      text: `Individual Transactions (max points: ${MAX_POINTS} - points: ${filteredTransactions.length})`,
    },
    credits: { enabled: false },
    xAxis: {
      title: { text: "Date" },
      type: "datetime",
      labels: {
        formatter: function (this: any) {
          const date = new Date(this.value);
          const day = String(date.getDate()).padStart(2, "0");
          const month = String(date.getMonth() + 1).padStart(2, "0");
          const year = String(date.getFullYear()).slice(-2);
          // If it is the first of the year or year has changed, show DD/MM/YY.
          if (
            this.isFirst ||
            (this.axis.tickPositions &&
              date.getFullYear() !==
                new Date(
                  this.axis.tickPositions[this.tickPos - 1]
                ).getFullYear())
          ) {
            return `${day}/${month}/${year}`;
          }
          // Otherwise, just DD/MM.
          return `${day}/${month}`;
        },
      },
    },
    yAxis: { title: { text: "Value R$" } },
    tooltip: {
      formatter: function (this: any) {
        const date = new Date(this.x);
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const year = String(date.getFullYear()).slice(-2);
        const value = this.y.toLocaleString("en-US", {
          minimumFractionDigits: 2,
        });
        return `<b>Date:</b> ${month}/${day}/${year}<br/><b>Value:</b> R$ ${value}`;
      },
    },
    series: [
      {
        name: "Revenues",
        color: "#19d23eff",
        data: filteredTransactions
          .filter((t) => t.transaction_type === "deposit")
          .map((t) => [t.date, Number(t.amount)]),
      },
      {
        name: "Expenses",
        color: "#d32f2f",
        data: filteredTransactions
          .filter((t) => t.transaction_type === "withdraw")
          .map((t) => [t.date, Number(t.amount)]),
      },
    ],
  };

  return (
    <HighchartsReact
      ref={chartRef}
      key={`scatterplot-${containerWidth}`}
      options={options}
      immutable={true}
      highcharts={Highcharts}
      containerProps={{
        style: { minHeight: "450px", maxHeight: "35vh", borderRadius: "8px" },
      }}
    />
  );
}
