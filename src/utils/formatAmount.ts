export const formatAmountFromCents = (amountFromCents: number): string => {
  const amount = formatAmountToCents(amountFromCents);
  const amountFormatted = formatAmount(amount);

  return amountFormatted;
};

export const formatAmount = (amount: number): string => {
  const LOCALE = "pt-BR";
  const amountFormatted = amount.toLocaleString(LOCALE, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `R$ ${amountFormatted}`;
};

export const formatAmountToCents = (amount: number): number => {
  return Number(amount) / 100;
};

export const formatAmountToFixedAndCentsWithSymbol = (
  amount: number
): string => {
  const amountToFixed = Number(amount.toFixed(2));

  return formatAmount(amountToFixed);
};
