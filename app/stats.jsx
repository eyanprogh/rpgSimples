import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { getPlayer } from "../database/sqlite";

export default function Stats() {
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    loadPlayer();
  }, []);

  function loadPlayer() {
    const data = getPlayer();
    setPlayer(data);
  }

  if (!player) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Carregando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Status do Jogador</Text>

      <View style={styles.card}>
        <Text style={styles.text}>⭐ Nível: {player.level}</Text>
        <Text style={styles.text}>✨ XP: {player.xp}</Text>
        <Text style={styles.text}>💰 Ouro: {player.gold}</Text>
        <Text style={styles.text}>❤️ Vida: {player.hp}</Text>
        <Text style={styles.text}>⚔️ Ataque: {player.attack}</Text>
        <Text style={styles.text}>🛡️ Defesa: {player.defense}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>⬅ Voltar</Text>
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

  loading: {
    color: "#fff",
    fontSize: 22,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 30,
  },

  card: {
    width: "90%",
    backgroundColor: "#444",
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },

  text: {
    color: "#fff",
    fontSize: 20,
    marginVertical: 5,
  },

  button: {
    backgroundColor: "#4a7aff",
    padding: 15,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});