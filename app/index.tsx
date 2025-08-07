import { router } from "expo-router";
import { View } from "react-native";
import Button from "../components/Button";
import { useTheme } from "../theme/ThemeProvider";

export default function Index() {
  const theme = useTheme();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.background,
      }}
    >
      <Button onPress={() => router.push("/signin")} title="Sign in" />
    </View>
  );
}
