import React from "react";
import { StyleSheet, Text, TextProps } from "react-native";
import { useTheme } from "../theme/ThemeProvider";

export default function ThemedText({ style, ...props }: TextProps) {
  const theme = useTheme();

  return <Text style={[styles.text, { color: theme.text }, style]} {...props} />;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
  },
});