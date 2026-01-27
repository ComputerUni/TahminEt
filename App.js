import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import GameStartScreen from "./screens/GameStartScreen";
import { useState, useEffect } from "react";
import GameScreen from "./screens/GameScreen";
import GameOverScreen from "./screens/GameOverScreen";
import HomeScreen from "./screens/HomeScreen";

export default function App() {
  const [userNumber, setUserNumber] = useState(null);
  const [gameIsOver, setGameIsOver] = useState(true);
  const [guessCounts, setGuessCounts] = useState(0);
  const [isHome, setIsHome] = useState(true);

  const sendedNumberHandler = (sendedNumber) => {
    setUserNumber(sendedNumber);
    setGameIsOver(false);
    setIsHome(false);
  };

  const gameOverHandler = (numberofGuess) => {
    setGameIsOver(true);
    setGuessCounts(numberofGuess);
  };

  const startNewGameHandler = () => {
    setUserNumber(null);
    setGuessCounts(0);
  };

  const goHomeHandler = () => {
    setUserNumber(null);
    setGuessCounts(0);
    setGameIsOver(true);
    setIsHome(true);
  };

  let screen = <HomeScreen onStartGame={() => setIsHome(false)} />;

  if (!isHome && !userNumber) {
    screen = <GameStartScreen onSendNumber={sendedNumberHandler} />;
  }

  if (userNumber) {
    screen = (
      <GameScreen userNumber={userNumber} onGameOver={gameOverHandler} />
    );
  }

  if (gameIsOver && userNumber) {
    screen = (
      <GameOverScreen
        roundsNumber={guessCounts}
        userNumber={userNumber}
        onStartNewGame={startNewGameHandler}
        onGoHome={goHomeHandler}
      />
    );
  }

  return (
    <LinearGradient colors={["#141E30", "#243B55"]} style={styles.container}>
      <StatusBar style="light" translucent />
      {screen}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
