export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("ko-KR").format(value);
}

export function formatCount(value: number) {
  if (value >= 10000) return `${(value / 10000).toFixed(1)}만`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}천`;
  return String(value);
}

export function campaignTypeLabel(t: string) {
  switch (t) {
    case "visit":
      return "방문형";
    case "delivery":
      return "배송형";
    case "purchase":
      return "구매평";
    case "reporter":
      return "기자단";
    default:
      return t;
  }
}
