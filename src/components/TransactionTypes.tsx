import { TRANSACTIONS_DATA } from "@/constants/dashboard";
import { Switch, Typography } from "@mui/material";

export function TransactionTypes() {
  const transactionTypes = Array.from(
    new Set(TRANSACTIONS_DATA.map((t) => t.transaction_type))
  );

  return transactionTypes.map((type) => (
    <Typography key={type} color="textPrimary">
      <Switch />
      {type}
    </Typography>
  ));
}
