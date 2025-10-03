import { TypeFormattedTransaction, TypeTransaction } from "@/types/dashoard";

interface Props {
  index: number;
  column: string;
  transaction: TypeTransaction | TypeFormattedTransaction;
}

export const getColumnValue = ({ index, column, transaction }: Props) => {
  switch (column) {
    case "N°":
      return index;
    case "Date":
      return typeof transaction.date === "string"
        ? transaction.date
        : new Date(transaction.date).toLocaleDateString();

    case "Value":
      return `R$ ${transaction.amount}`;
    case "Type":
      return transaction.transaction_type;
    case "Currency":
      return transaction.currency;
    case "Account":
      return transaction.account;
    case "Industry":
      return transaction.industry;
    case "State":
      return transaction.state;
    default:
      return "";
  }
};
