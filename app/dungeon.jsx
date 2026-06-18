import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import Dice from "../components/Dice";

export default function Dungeon() {
  const [event, setEvent] = useState(
    "Entre na masmorra e sacuda o celular para explorar!"
  );

  function explore(result) {
    if (result <= 5) {
      setEvent("👹 Um Goblin apareceu!");
      setTimeout(() => {
        router.push("/battle");
      }, 1500);
    } else if (result <= 10) {
      setEvent("📦 Você encontrou um baú!");
    } else if (result <= 15) {
      setEvent("💰 Você encontrou 20 moedas de ouro!");
    } else if (result <= 18) {
      setEvent("🪤 Você caiu em uma armadilha e perdeu vida!");
    } else {
      setEvent("✨ Nada aconteceu. Continue explorando.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏰 Masmorra</Text>

      <Text style={styles.event}>
        {event}
      </Text>

      <Dice onRoll={explore} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/stats")}
      >
        <Text style={styles.buttonText}>📊 Ver Status</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/inventory")}
      >
        <Text style={styles.buttonText}>🎒 Inventário</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 30,
  },

  event: {
    fontSize: 20,
    color: "#fff",
    textAlign: "center",
    marginBottom: 30,
    minHeight: 60,
  },

  button: {
    width: "80%",
    backgroundColor: "#4a7aff",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});