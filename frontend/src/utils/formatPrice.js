export const formatPrice = (amount) => {
  const numeric = Number(amount) || 0;
  return `Rs. ${numeric.toLocaleString("en-PK")}`;
};

export const calculateDeliveryFee = (subtotal) => {
  if (subtotal <= 0) return 0;
  return subtotal >= 3000 ? 0 : 250;
};
