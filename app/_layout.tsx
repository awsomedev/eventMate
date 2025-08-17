import "react-native-gesture-handler";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack, useLocalSearchParams } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "react-native-reanimated";

import { useColorScheme } from "react-native";
import { TamaguiProvider } from "tamagui";
import tamaguiConfig from "../tamagui.config";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { initNotifications } from "@/src/utils/notifications";
import DeeplinkManager from "@/src/utils/deeplink";

export { ErrorBoundary } from "expo-router";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  const { screen, id, file } = useLocalSearchParams();

  useEffect(() => {
    console.log({ screen, id, file });
    initNotifications();
  }, []);

  // Deep linking handled via app/+native-intent.tsx

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();

  return (
    <TamaguiProvider
      config={tamaguiConfig}
      defaultTheme={(colorScheme ?? "light") as any}
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Stack initialRouteName="(tabs)">
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="(event)/[id]"
            options={{
              title: "Event Details",
              headerBackButtonDisplayMode: "minimal",
              headerTintColor: "#121417",
            }}
          />
        </Stack>
      </GestureHandlerRootView>
    </TamaguiProvider>
  );
}
