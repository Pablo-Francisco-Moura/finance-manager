import { useFilterStore } from "@/store/filterStore";
import { TRANSACTIONS_DATA } from "@/constants/dashboard";
import { Switch, Typography } from "@mui/material";

export function TransactionTypes() {
  const transactionTypes = Array.from(
    new Set(TRANSACTIONS_DATA.map((t) => t.transaction_type))
  );

  const { noTransactionTypes, setNoTransactionTypes } = useFilterStore();

  const handleToggle = (type: string) => {
    if (noTransactionTypes.includes(type)) {
      setNoTransactionTypes(noTransactionTypes.filter((t) => t !== type));
    } else {
      setNoTransactionTypes([...noTransactionTypes, type]);
    }
  };

  return transactionTypes.length > 0
    ? transactionTypes.map((type) => (
        <Typography key={type} color="textPrimary">
          <Switch
            checked={!noTransactionTypes.includes(type)}
            onChange={() => handleToggle(type)}
          />
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </Typography>
      ))
    : null;
}
