import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { initDatabase } from "../database/sqlite";

export default function Index() {

  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚔️ Pocket Dungeon ⚔️</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/dungeon")}
      >
        <Text style={styles.buttonText}>🎮 Novo Jogo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/dungeon")}
      >
        <Text style={styles.buttonText}>▶️ Continuar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/inventory")}
      >
        <Text style={styles.buttonText}>🎒 Inventário</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/stats")}
      >
        <Text style={styles.buttonText}>📊 Status</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1d1d1d",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 60,
  },

  button: {
    width: "80%",
    backgroundColor: "#4a7aff",
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});