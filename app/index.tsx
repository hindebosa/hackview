import { router } from "expo-router";
import { Button, useColorScheme, View } from "react-native";
import { theme } from "../theme/theme";

export default function Index() {
  const colorScheme = useColorScheme();
  const backgroundColor = colorScheme === "dark" ? theme.background : "#fff";
  const textColor = colorScheme === "dark" ? theme.text : theme.background;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor,
      }}
    >
      <Button onPress={() => router.push("/auth/signin")} title="Sign in" />
    </View>
  );
}
