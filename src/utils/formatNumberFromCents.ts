export const formatNumberFromCents = (cents: number, currency?: string) => {
  const value = cents / 100;
  let locale = "pt-BR";
  if (currency === "USD") locale = "en-US";
  if (currency === "EUR") locale = "de-DE";

  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};
