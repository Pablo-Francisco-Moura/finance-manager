import { useFilterStore } from "@/store/filterStore";
import { TRANSACTIONS_DATA } from "@/constants/dashboard";
import { Switch, Typography } from "@mui/material";

export function TransactionTypes() {
  const transactionTypes = Array.from(
    new Set(TRANSACTIONS_DATA.map((t) => t.transaction_type))
  );

  const { transactionTypes: selectedTypes, setTransactionTypes } =
    useFilterStore();

  const handleToggle = (type: string) => {
    if (selectedTypes.includes(type)) {
      setTransactionTypes(selectedTypes.filter((t) => t !== type));
    } else {
      setTransactionTypes([...selectedTypes, type]);
    }
  };

  return transactionTypes.length > 0
    ? transactionTypes.map((type) => (
        <Typography key={type} color="textPrimary">
          <Switch
            checked={selectedTypes.includes(type)}
            onChange={() => handleToggle(type)}
          />
          {type}
        </Typography>
      ))
    : null;
}
