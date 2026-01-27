import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import Title from "../components/Title";
import Button from "../components/Button";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";

export default function GameOverScreen({
  roundsNumber,
  userNumber,
  onStartNewGame,
  onGoHome,
}) {
  return (
    <View style={styles.container}>
      {/* <Title>Oyun Tamamlandı</Title> */}
      <View style={styles.imageView}>
        <Image style={styles.image} source={require("../assets/game.png")} />
      </View>
      <Text style={styles.result}>
        <Text style={styles.countAndNumber}>{roundsNumber}</Text> denemeyle
        <Text style={styles.countAndNumber}> {userNumber}</Text> sayısını buldun
      </Text>
      <View style={styles.buttonContainer}>
        <Button style={styles.button} variant="warning">
          <AntDesign
            onPress={onStartNewGame}
            name="reload"
            size={20}
            color="black"
          />
        </Button>
        <Button style={styles.button} variant="favorite">
          <Feather onPress={onGoHome} name="home" size={20} color="black" />
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  imageView: {
    width: 300,
    height: 300,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  result: {
    fontSize: 18,
    color: "#FFD700",
    textAlign: "center",
  },
  countAndNumber: {
    fontWeight: "bold",
    fontSize: 20,
  },

  button: {
    marginTop: 20,
    color: "#FFD700",
    width: 50,
    height: 50,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 30,
  },
});
