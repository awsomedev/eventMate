const SCHEME = "eventmate://";

type DeeplinkResult = { screen: string; params: Record<string, string> } | null;

function buildQuery(params: Record<string, string>): string {
  const parts: string[] = [];
  for (const key of Object.keys(params)) {
    const k = encodeURIComponent(key);
    const v = encodeURIComponent(params[key] ?? "");
    parts.push(`${k}=${v}`);
  }
  return parts.join("&");
}

function parseQuery(query: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!query) return out;
  for (const pair of query.split("&")) {
    if (!pair) continue;
    const [rk, rv = ""] = pair.split("=");
    const k = decodeURIComponent(rk);
    const v = decodeURIComponent(rv);
    out[k] = v;
  }
  return out;
}

function createDeeplink(
  screen: string,
  params: Record<string, string>
): string {
  const s = encodeURIComponent(screen);
  const qs = buildQuery(params);
  return `${SCHEME}${s}${qs ? `?${qs}` : ""}`;
}

function parseDeeplink(uri: string): DeeplinkResult {
  if (!uri.startsWith(SCHEME)) return null;
  const payload = uri.substring(SCHEME.length);
  const [rawScreen, query = ""] = payload.split("?");
  try {
    const screen = decodeURIComponent(rawScreen);
    const params = parseQuery(query);
    return { screen, params };
  } catch {
    return null;
  }
}

function getColdStartPath(deeplinkResult: DeeplinkResult) {
  if (!deeplinkResult) return null;
  if (deeplinkResult.screen === "events" && deeplinkResult.params.eventId) {
    return "/?screen=events&id=" + deeplinkResult.params.eventId;
  }
  return null;
}

const DeeplinkManager = { createDeeplink, parseDeeplink, getColdStartPath };
export default DeeplinkManager;
