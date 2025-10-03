export type TypeTransaction = {
  date: number;
  state: string;
  amount: string;
  account: string;
  industry: string;
  currency: string;
  transaction_type: "deposit" | "withdraw";
};

export type TypeFormattedTransaction = {
  date: string;
  state: string;
  amount: string;
  account: string;
  industry: string;
  currency: string;
  transaction_type: "deposit" | "withdraw";
};

export type TypeTableColumn = { label: string; searchBy?: string };
