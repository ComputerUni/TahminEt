import { StyleSheet, View, Image } from "react-native";
import React from "react";
import Button from "../components/Button";
import Feather from "@expo/vector-icons/Feather";

export default function HomeScreen({ onStartGame }) {
  return (
    <View style={styles.container}>
      <View style={styles.imageView}>
        <Image
          style={styles.image}
          source={require("../assets/game-start.png")}
        />
      </View>
      <View>
        <Button style={styles.button} variant="warning" onPress={onStartGame}>
          <Feather name="play" size={20} color="black" />
        </Button>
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

  buttonText: {
    fontWeight: "bold",
    color: "black",
  },
  imageView: {
    marginBottom: 100,
    width: 300,
    height: 300,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
});
