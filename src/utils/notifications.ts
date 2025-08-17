import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function initNotifications() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Default",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
}

export async function ensureNotificationPermissions(): Promise<boolean> {
  const existing = await Notifications.getPermissionsAsync();
  let status = existing.status;
  if (status !== "granted") {
    const req = await Notifications.requestPermissionsAsync();
    status = req.status;
  }
  return status === "granted";
}

export async function scheduleEventReminder(
  title: string,
  startAtISO: string,
  minutesBefore: number = 30
): Promise<string | undefined> {
  const ok = await ensureNotificationPermissions();
  if (!ok) return undefined;

  const eventTime = new Date(startAtISO).getTime();
  let fireAt = new Date(eventTime - minutesBefore * 60 * 1000);
  if (fireAt.getTime() <= Date.now()) {
    fireAt = new Date(Date.now() + 5 * 1000);
  }

  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: "Upcoming event",
      body: `${title} starts soon`,
      data: { startAt: startAtISO },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: fireAt,
    },
  });
  return id;
}

export async function presentImmediateNotification(
  title: string,
  body?: string
): Promise<string | undefined> {
  const ok = await ensureNotificationPermissions();
  if (!ok) return undefined;
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: null,
  });
}
