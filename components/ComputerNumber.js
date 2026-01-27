import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function ComputerNumber({ children }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    marginVertical: 24,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 20,
    backgroundColor: "#1c2a44",
    borderWidth: 2,
    borderColor: "#FFD700",
    shadowColor: "#FFD700",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },

  text: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFD700",
    textAlign: "center",
    letterSpacing: 1,
  },
});
