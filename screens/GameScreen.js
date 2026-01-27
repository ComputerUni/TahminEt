import { Alert, StyleSheet, Text, View, FlatList } from "react-native";
import React, { useState, useEffect } from "react";
import Title from "../components/Title";
import ComputerNumber from "../components/ComputerNumber";
import Button from "../components/Button";
import AntDesign from "@expo/vector-icons/AntDesign";
import ComputerGuess from "../components/ComputerGuess";

let minNumber = 1;
let maxNumber = 100;

export default function GameScreen({ userNumber, onGameOver }) {
  const generateNumber = (min, max, exclude) => {
    const randomNumber = Math.floor(Math.random() * (max - min)) + min;

    if (randomNumber === exclude) {
      return generateNumber(min, max, exclude);
    } else {
      return randomNumber;
    }
  };

  const nextGuessHandler = (direction) => {
    if (
      (direction === "lower" && currentGuess < userNumber) ||
      (direction === "greater" && currentGuess > userNumber)
    ) {
      Alert.alert("Hadi oradan", "Yanlış olduğunu bile bile basıyorsun!...", [
        { text: "Tamam", style: "cancel" },
      ]);
      return;
    }
    if (direction === "lower") {
      maxNumber = currentGuess;
    } else {
      minNumber = currentGuess + 1;
    }
    const newRandomNumber = generateNumber(minNumber, maxNumber, currentGuess);
    setCurrentGuess(newRandomNumber);
    setGuessCounts((prevGuess) => [newRandomNumber, ...prevGuess]);
  };

  const initialGuess = generateNumber(1, 100, userNumber);
  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [guessCounts, setGuessCounts] = useState([initialGuess]);

  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver(guessCounts.length);
    }
  }, [currentGuess, userNumber, onGameOver]);

  //Oyun tekrar başladığında hata almasın diye bir kez render edilmesi için useEffect ile min ve max'ı belirtiyoruz.
  useEffect(() => {
    minNumber = 1;
    maxNumber = 100;
  }, []);

  return (
    <View style={styles.container}>
      <Title>Bilgisayar Tahmini</Title>
      <ComputerNumber>{currentGuess}</ComputerNumber>
      <View style={styles.guessContainer}>
        <Text style={styles.guessText}>Altında mı? Üstünde mi?</Text>
        <View style={styles.buttonContainer}>
          <Button
            onPress={nextGuessHandler.bind(this, "lower")}
            variant="danger"
          >
            <AntDesign name="minus" size={16} color="white" />
          </Button>
          <Button
            onPress={nextGuessHandler.bind(this, "greater")}
            variant="primary"
          >
            <AntDesign name="plus" size={16} color="white" />
          </Button>
        </View>
      </View>
      <View style={styles.guess}>
        <FlatList
          data={guessCounts}
          keyExtractor={(itemData) => itemData}
          renderItem={(itemData) => (
            <ComputerGuess
              roundNumber={guessCounts.length - itemData.index}
              guess={itemData.item}
            />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    marginTop: 20,
  },
  guessContainer: {
    backgroundColor: "#ffa726",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    marginHorizontal: 10,
    marginBottom: 10,
  },

  guessText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    alignSelf: "center",
    marginTop: 15,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginTop: 25,
  },
  guess: {
    flex: 1,
  },
});
