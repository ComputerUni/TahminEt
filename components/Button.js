import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
//style={[styles.button, styles[variant], style]}

export default function Button({ children, variant, style, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
        style, //override yani dışarıda ayrı bir şey belirtmek istediğimizde gerekir <Button variant="danger" backgroundColor:'purple'>Temizle</Button>
      ]}
      onPress={onPress}
    >
      <Text style={styles.text}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    width: 150,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },

  primary: {
    backgroundColor: "#2ecc71",
  },

  danger: {
    backgroundColor: "#e74c3c",
  },

  warning: {
    backgroundColor: "#FFD700",
  },

  favorite: {
    backgroundColor: "purple",
  },

  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.6,
  },
});
