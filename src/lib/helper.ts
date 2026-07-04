export function formatCategory(category: string) {
  if (!category) return "";
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatDate(dateStr: string) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
}
export function getLabel(
  options: { label: string; value: string }[],
  value: string,
  placeholder: string,
) {
  if (!value || value === "all") return placeholder;
  return options.find((item) => item.value === value)?.label ?? placeholder;
}
