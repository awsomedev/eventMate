export function formatTimeAndVenue(startAt?: string, venue?: string) {
  if (!startAt) return "";
  const s = new Date(startAt);
  const tOpts: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
  };
  const st = s.toLocaleTimeString(undefined, tOpts);
  return venue ? `${st} · ${venue}` : st;
}

export function formatDateRange(startAt?: string, endAt?: string) {
  if (!startAt || !endAt) return "";
  const s = new Date(startAt);
  const e = new Date(endAt);
  const sOpts: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  };
  const tOpts: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
  };
  const d = s.toLocaleDateString(undefined, sOpts);
  const st = s.toLocaleTimeString(undefined, tOpts);
  const et = e.toLocaleTimeString(undefined, tOpts);
  return `${d} · ${st} - ${et}`;
}
