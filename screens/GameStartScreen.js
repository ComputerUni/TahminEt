import { StyleSheet, Text, View, TextInput, Alert } from "react-native";
import React from "react";
import Button from "../components/Button";
import { useState } from "react";
import Title from "../components/Title";

export default function GameStartScreen({ onSendNumber }) {
  const [enteredNumber, setEnteredNumber] = useState("");
  const resetHandler = () => {
    setEnteredNumber("");
  };

  const confirmHandler = () => {
    const chosenNumber = parseInt(enteredNumber);
    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert("Geçersiz Sayı!", "Sayı 1 ile 99 arasında olmalıdır", [
        { text: "Tamam", style: "destructive", onPress: resetHandler },
      ]);
      return;
    }
    onSendNumber(chosenNumber);
  };

  const numberHandler = (text) => {
    setEnteredNumber(text);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.guessContainer}>
          <Text style={styles.label}>Sayı</Text>
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            maxLength={2}
            onChangeText={numberHandler}
            value={enteredNumber}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button onPress={resetHandler} variant="danger" style={styles.button}>
            Temizle
          </Button>
          <Button onPress={confirmHandler} variant="primary">
            Onayla
          </Button>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    fontWeight: "700",
    fontSize: 22,
    marginBottom: 16,
    color: "#f5f5f5",
  },

  card: {
    backgroundColor: "#ffa726",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 30,
    paddingHorizontal: 25,
    borderRadius: 22,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    gap: 16,
  },

  guessContainer: {
    alignItems: "center",
  },

  label: {
    marginBottom: 6,
    fontWeight: "700",
    color: "#fff8e1",
    fontSize: 14,
    letterSpacing: 0.5,
  },

  input: {
    width: 56,
    height: 36,
    fontSize: 24,
    fontWeight: "800",
    color: "#ffffff",
    textAlign: "center",
    borderBottomWidth: 3,
    borderBottomColor: "#ffe082",
    paddingVertical: 0,
  },

  buttonContainer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 10,
    marginBottom: 0,
  },

  button: {
    backgroundColor: "purple",
  },
});
