import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function ComputerGuess({ roundNumber, guess }) {
  return (
    <View style={styles.listItem}>
      <Text style={styles.roundNumber}>{roundNumber}. Tahmin</Text>

      <View style={styles.guessBox}>
        <Text style={styles.guess}>{guess}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FFD700",
    marginHorizontal: 15,
  },

  roundNumber: {
    color: "#FFD700",
    fontWeight: "bold",
    fontSize: 15,
  },

  guessBox: {
    minWidth: 50,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#FFD700",
    backgroundColor: "rgba(255,215,0,0.08)",
    alignItems: "center",
  },

  guess: {
    color: "#FFD700",
    fontWeight: "bold",
    fontSize: 15,
  },
});
