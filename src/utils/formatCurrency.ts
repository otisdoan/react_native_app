export const formatCurrency = (amount: string | number): string => {
  const numAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(numAmount);
};

export const formatPrice = (price: string | number): string => {
  return Number(price).toLocaleString("vi-VN") + "đ";
};
