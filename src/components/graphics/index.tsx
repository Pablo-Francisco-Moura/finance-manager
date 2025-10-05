import { Box } from "@mui/material";
import { PieChart } from "./PieChart";
import { Scatterplot } from "./Scatterplot";
import { TypeTransaction } from "@/types/dashoard";
import { AccumulatedBalance } from "./AccumulatedBalance";
import { useEffect, useRef, useState } from "react";

interface Props {
  transactions: TypeTransaction[];
}

export function Graphics({ transactions }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [limitPoints, setLimitPoints] = useState<number>(1500);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const updateChartSize = () => {
    if (containerRef.current) {
      const { offsetWidth } = containerRef?.current;
      setContainerWidth(offsetWidth);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      updateChartSize();
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [containerRef?.current?.offsetWidth, updateChartSize]);

  return (
    <Box
      ref={containerRef}
      sx={{
        gap: "12px",
        flex: 1,
        display: "flex",
        overflow: "auto",
        flexDirection: "column",
      }}
    >
      <AccumulatedBalance
        limitPoints={limitPoints}
        transactions={transactions}
        containerWidth={containerWidth}
      />
      <Scatterplot
        limitPoints={limitPoints}
        transactions={transactions}
        containerWidth={containerWidth}
      />
      <PieChart transactions={transactions} containerWidth={containerWidth} />
    </Box>
  );
}
