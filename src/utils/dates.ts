export function formatEventRange(startAt?: string, endAt?: string) {
  if (!startAt || !endAt) return "";
  const s = new Date(startAt);
  const e = new Date(endAt);
  const sOpts: Intl.DateTimeFormatOptions = {
    month: "long",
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
