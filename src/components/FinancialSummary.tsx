import React from "react";
import styled from "styled-components";
import { Typography } from "@mui/material";
import { getSummary } from "@/utils/getSummary";
import { TRANSACTIONS } from "@/constants/transactions";
import { formatCurrencyFromCents } from "@/utils/formatCurrencyFromCents";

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
  const summary = getSummary(TRANSACTIONS);

  const cards = [
    {
      key: "revenues",
      title: "Revenues",
      value: formatCurrencyFromCents(
        summary.revenues,
        TRANSACTIONS[0]?.currency
      ),
      bg: "#2e7d32",
    },
    {
      key: "despesas",
      title: "Despesas",
      value: formatCurrencyFromCents(
        summary.despesas,
        TRANSACTIONS[0]?.currency
      ),
      bg: "#c62828",
    },
    {
      key: "pendentes",
      title: "Pendentes",
      value: formatCurrencyFromCents(
        summary.pending,
        TRANSACTIONS[0]?.currency
      ),
      bg: "#f9a825",
    },
    {
      key: "totalBalance",
      title: "Total Balance",
      value: formatCurrencyFromCents(
        summary.totalBalance,
        TRANSACTIONS[0]?.currency
      ),
      bg: "#1565c0",
    },
  ];

  return (
    <div>
      <Typography variant="h6">Financial Summary</Typography>
      {cards.map(({ key, title, value, bg }) => (
        <Card key={key} bg={bg} style={{ marginBottom: "12px" }}>
          <Title>{title}</Title>
          <Value>{value}</Value>
        </Card>
      ))}
    </div>
  );
}
