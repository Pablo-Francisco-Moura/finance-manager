import { PieChart } from "./PieChart";
import { Scatterplot } from "./Scatterplot";
import { LIMIT_OPTIONS } from "@/constants/dashboard";
import { TypeTransaction } from "@/types/dashoard";
import { AccumulatedBalance } from "./AccumulatedBalance";
import { useEffect, useRef, useState, useCallback } from "react";
import { Box, FormControl, InputLabel, MenuItem, Select } from "@mui/material";

interface Props {
  transactions: TypeTransaction[];
}

export function Graphics({ transactions }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [limitPoints, setLimitPoints] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("limitPoints");
      return stored === "" ? 0 : stored ? Number(stored) : 1500;
    }
    return 1500;
  });
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const updateChartSize = useCallback(() => {
    if (containerRef.current) {
      const { offsetWidth } = containerRef.current;
      setContainerWidth(offsetWidth);
    }
  }, [containerRef]);

  useEffect(() => {
    const handleResize = () => {
      updateChartSize();
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [updateChartSize]);

  useEffect(() => {
    localStorage.setItem("limitPoints", String(limitPoints));
  }, [limitPoints]);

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
      <div
        style={{
          display: "flex",
          borderRadius: "10px",
          justifyContent: "flex-end",
          backgroundColor: "#fff",
          padding: "12px",
        }}
      >
        <FormControl sx={{ minWidth: "100px" }}>
          <InputLabel id="limit-points-select-label">
            {"Limit Points"}
          </InputLabel>

          <Select
            label="Limit Points"
            value={limitPoints}
            labelId="limit-points-select-label"
            onChange={(e) => setLimitPoints(Number(e.target.value))}
          >
            {LIMIT_OPTIONS.map((opt) => (
              <MenuItem key={opt} value={opt}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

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
