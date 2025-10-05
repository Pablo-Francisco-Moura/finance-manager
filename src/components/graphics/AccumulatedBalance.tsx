import { useRef } from "react";
import { TypeTransaction } from "@/types/dashoard";
import { reduceTransactions } from "@/utils/reduceTransactions";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

interface Props {
  limitPoints: number;
  transactions: TypeTransaction[];
  containerWidth: number;
}

export function AccumulatedBalance({
  limitPoints,
  transactions,
  containerWidth,
}: Props) {
  const chartRef = useRef<any>(null);

  // Sort by date to ensure temporal integrity.
  const sortedTransactions = transactions
    .slice()
    .sort((a, b) => a.date - b.date);

  const filteredTransactions = reduceTransactions(
    sortedTransactions,
    limitPoints
  );

  // Calculates accumulated balance
  let balance = 0;
  const balanceByDate: [number, number][] = filteredTransactions.map((t) => {
    const value =
      t.transaction_type === "deposit" ? Number(t.amount) : -Number(t.amount);
    balance += value;
    return [t.date, balance];
  });

  const options = {
    chart: { type: "line", zoomType: "x" },
    title: {
      text: `Balance Accumulated Over Time (points: ${limitPoints})`,
    },
    credits: { enabled: false },
    xAxis: {
      type: "datetime",
      title: { text: "Date" },
      labels: {
        formatter: function (this: any) {
          const date = new Date(this.value);
          const month = String(date.getMonth() + 1).padStart(2, "0");
          const day = String(date.getDate()).padStart(2, "0");
          const year = String(date.getFullYear()).slice(-2);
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
          return `${day}/${month}`;
        },
      },
    },
    yAxis: {
      title: { text: "Accumulated Balance R$" },
    },
    tooltip: {
      formatter: function (this: any) {
        const date = new Date(this.x);
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const year = String(date.getFullYear()).slice(-2);
        const value = this.y.toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
        });
        return `<b>Date:</b> ${day}/${month}/${year}<br/><b>Balance:</b> ${value}`;
      },
    },
    series: [
      {
        name: "Accumulated Balance",
        data: balanceByDate,
        color: "#1976d2",
      },
    ],
  };

  return (
    <HighchartsReact
      ref={chartRef}
      key={`accumulatedBalance-${containerWidth}`}
      options={options}
      immutable={true}
      highcharts={Highcharts}
      containerProps={{
        style: { minHeight: "450px", maxHeight: "35vh", borderRadius: "8px" },
      }}
    />
  );
}
