export const parseAmountToCents = (amountStr: string) => {
  // Remove any non-digit character.
  const digits = amountStr.replace(/\D/g, "");
  return parseInt(digits || "0", 10); // Returns in cents.
};
