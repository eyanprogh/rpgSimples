import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { addItem } from "../database/sqlite";
import { getPlayer, updatePlayer } from "../database/sqlite";
import Dice from "../components/Dice";

export default function Dungeon() {
  const [event, setEvent] = useState(
    "Entre na masmorra e sacuda o celular para explorar!",
  );

  function explore(result) {
    if (result <= 5) {
      setEvent("👹 Um Goblin apareceu!");
      setTimeout(() => {
        router.push("/battle");
      }, 1500);
    } else if (result <= 10) {
      const items = [
        "Poção de Vida 🧪",
        "Espada de Ferro ⚔️ ",
        "Escudo de Madeira 🛡️",
        "Anel Mágico 💍",
      ];

      const item = items[Math.floor(Math.random() * items.length)];

      addItem(item);

      setEvent(`📦 Você encontrou um baú!\n🎁 Recebeu: ${item}`);
    } else if (result <= 15) {
      setEvent("💰 Você encontrou 20 moedas de ouro!");
      addItem("Moeda de Ouro", 20);
    } else if (result <= 18) {
      const player = getPlayer();

      const damage = 10;

      let newHp = player.hp - damage;

      if (newHp < 0) {
        newHp = 0;
      }

      updatePlayer(
        player.level,
        player.xp,
        player.gold,
        newHp,
        player.attack,
        player.defense,
      );

      setEvent(`🪤 Você caiu em uma armadilha!\n❤️ Perdeu ${damage} de vida!`);
    } else {
      setEvent("✨ Nada aconteceu. Continue explorando.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏰 Masmorra</Text>

      <Text style={styles.event}>{event}</Text>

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

      <TouchableOpacity style={styles.button} onPress={() => router.push("/")}>
        <Text style={styles.buttonText}>🏁 Inicio</Text>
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
