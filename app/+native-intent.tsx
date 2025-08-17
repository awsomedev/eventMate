import DeeplinkManager from "@/src/utils/deeplink";

export function redirectSystemPath({
  path,
  initial,
}: {
  path: string;
  initial: boolean;
}) {
  const result = DeeplinkManager.parseDeeplink(path);
  if (initial) {
    const rm = DeeplinkManager.getColdStartPath(result);
    console.log(rm);
    return "/modal?file=" + encodeURIComponent(path);
  }
  if (result && result.screen === "events" && result.params.eventId) {
    const id = encodeURIComponent(result.params.eventId);
    return `/(event)/${id}`;
  }
  return null;
}
