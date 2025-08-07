import { AuthProvider } from "@/context/AuthContext";
import { Stack } from "expo-router";
import { ThemeProvider } from "../theme/ThemeProvider";

export default function RootLayout() {
  return (
    <AuthProvider>
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="auth" />
      </Stack>
    </ThemeProvider>
    </AuthProvider>
  );
}
