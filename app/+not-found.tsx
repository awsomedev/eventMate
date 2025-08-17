import { Link, Stack } from "expo-router";
import { Box } from "@/src/platform/Box";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <Box
        flex={1}
        backgroundColor="#3b82f6"
        alignItems="center"
        justifyContent="center"
      >
        <Link href="/(tabs)/AllEvents">Go to home screen!</Link>
      </Box>
    </>
  );
}
