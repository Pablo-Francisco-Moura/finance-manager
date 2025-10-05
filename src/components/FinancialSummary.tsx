import { Typography } from "@mui/material";
import { getSummary } from "@/utils/getSummary";
import { useFilterStore } from "@/store/filterStore";
import { TRANSACTIONS_DATA } from "@/constants/dashboard";
import { useEffect, useState } from "react";
import { formatCurrencyFromCents } from "@/utils/formatCurrencyFromCents";
import styled from "styled-components";

const Card = styled.div<{ bg: string }>`
  color: #fff;
  padding: 16px;
  display: flex;
  background: ${(p) => p.bg};
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  min-height: 96px;
  border-radius: 12px;
  flex-direction: column;
  justify-content: center;
`;

const Title = styled.div`
  opacity: 0.95;
  font-size: 0.95rem;
  font-weight: 600;
`;

const Value = styled.div`
  font-size: 1.5rem;
  margin-top: 8px;
  font-weight: 700;
`;

export function FinancialSummary() {
  const { fromDate, toDate } = useFilterStore();

  const [transactions, setTransactions] = useState(TRANSACTIONS_DATA);

  const summary = getSummary(transactions);

  const cards = [
    {
      key: "revenues",
      title: "Revenues",
      value: formatCurrencyFromCents(
        summary.revenues,
        TRANSACTIONS_DATA[0]?.currency
      ),
      bg: "#2e7d32",
    },
    {
      key: "expenses",
      title: "Expenses",
      value: formatCurrencyFromCents(
        summary.expenses,
        TRANSACTIONS_DATA[0]?.currency
      ),
      bg: "#c62828",
    },
    {
      key: "pending",
      title: "Pending",
      value: formatCurrencyFromCents(
        summary.pending,
        TRANSACTIONS_DATA[0]?.currency
      ),
      bg: "#f9a825",
    },
    {
      key: "totalBalance",
      title: "Total Balance",
      value: formatCurrencyFromCents(
        summary.totalBalance,
        TRANSACTIONS_DATA[0]?.currency
      ),
      bg: "#1565c0",
    },
  ];

  useEffect(() => {
    let filteredTransactions = [...TRANSACTIONS_DATA];

    if (fromDate) {
      const from = new Date(fromDate).getTime();
      filteredTransactions = filteredTransactions.filter((t) => t.date >= from);
    }

    if (toDate) {
      const to = new Date(toDate).getTime();
      filteredTransactions = filteredTransactions.filter((t) => t.date <= to);
    }

    setTransactions(filteredTransactions);
  }, [fromDate, toDate]);

  return (
    <div
      style={{
        gap: "12px",
        width: "250px",
        height: "100%",
        display: "flex",
        padding: "12px",
        minWidth: "200px",
        overflowY: "auto",
        borderRadius: "10px",
        flexDirection: "column",
        backgroundColor: "#fff",
      }}
    >
      <Typography align="center" color="text.primary" variant="h6" noWrap>
        Financial Summary
      </Typography>
      {cards.map(({ key, title, value, bg }) => (
        <Card key={key} bg={bg}>
          <Title>{title}</Title>
          <Value>{value}</Value>
        </Card>
      ))}
    </div>
  );
}
