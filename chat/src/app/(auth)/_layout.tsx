import { Colors } from "@/constants/colors";
import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: Colors.background,
        },
      }}
    >
      {/* <Stack.Screen name="(auth)/sign-in" />
      <Stack.Screen name="(auth)/sign-up" /> */}
    </Stack>
  );
}
