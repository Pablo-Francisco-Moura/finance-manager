export const formatCurrencyFromCents = (cents: number, currency?: string) => {
  const value = cents / 100;
  const currencyCode = currency || "BRL";
  let locale = "pt-BR";
  if (currencyCode === "USD") locale = "en-US";
  if (currencyCode === "EUR") locale = "de-DE";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
  }).format(value);
};
