import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function Title({ children }) {
  return (
    <View>
      <Text style={styles.title}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#FFD700",
    textAlign: "center",
    marginVertical: 20,
    textShadowColor: "rgba(0, 0, 0, 0.75)", // hafif gölge
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
});
