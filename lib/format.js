export function formatPrice(amount) {
  const num = Number(amount ?? 0);
  if (!Number.isFinite(num)) return "BDT 0";
  return `BDT ${num.toLocaleString("en-US")}`;
}

export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function dashboardPathForRole(role) {
  if (role === "admin") return "/dashboard/admin";
  if (role === "seller") return "/dashboard/seller";
  return "/dashboard/user";
}
