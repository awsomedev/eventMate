import React, { useEffect } from "react";
import { router, Tabs, useLocalSearchParams } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

export default function TabLayout() {
  const { screen, id, file } = useLocalSearchParams();
  useEffect(() => {
    console.log("screen", screen, id, file);
    if (screen === "events" && id) {
      router.push(`/(event)/${id}`);
    }
  }, [screen, id]);
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: "#111827",
        tabBarInactiveTintColor: "#9CA3AF",
      }}
      initialRouteName="index"
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "All Events",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome
              name="home"
              size={Math.max(14, size - 4)}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="Plan"
        options={{
          title: "Plan Event",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome
              name="calendar"
              size={Math.max(14, size - 4)}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
