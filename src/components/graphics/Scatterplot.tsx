import { TypeTransaction } from "@/types/dashoard";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

interface Props {
  transactions: TypeTransaction[];
  containerWidth: number;
}

export function Scatterplot({ transactions, containerWidth }: Props) {
  const MAX_POINTS = 1000;
  const filteredTransactions = transactions.slice(0, MAX_POINTS);

  // Scatterplot: each record is a point, x = date
  const options = {
    chart: { type: "scatter" },
    title: {
      text: `Individual Transactions (max points: ${MAX_POINTS})`,
    },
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
      key={`scatterplot-${containerWidth}`}
      highcharts={Highcharts}
      options={options}
      containerProps={{
        style: { minHeight: "400px", borderRadius: "4px" },
      }}
    />
  );
}
