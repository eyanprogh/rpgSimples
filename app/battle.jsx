import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { router } from "expo-router";
import { getPlayer, updatePlayer } from "../database/sqlite";
import Dice from "../components/Dice";

export default function Battle() {
  const player = getPlayer();
  const [playerHp, setPlayerHp] = useState(player.hp);
  const [enemyHp, setEnemyHp] = useState(50);
  const [message, setMessage] = useState(
    "👹 Um Goblin apareceu! Sacuda o celular para atacar.",
  );

  function attack(result) {
    if (enemyHp <= 0 || playerHp <= 0) return;

    // Dano do jogador
    const playerDamage = result + 5;

    let newEnemyHp = enemyHp - playerDamage;

    if (newEnemyHp < 0) newEnemyHp = 0;

    setEnemyHp(newEnemyHp);

    if (newEnemyHp <= 0) {
      const player = getPlayer();

      const xpReward = 20;
      const goldReward = 10;

      updatePlayer(
        player.level,
        player.xp + xpReward,
        player.gold + goldReward,
        player.hp,
        player.attack,
        player.defense,
      );

      setMessage(
        `🏆 Você derrotou o Goblin!\n+${xpReward} XP\n+${goldReward} Ouro`,
      );

      setTimeout(() => {
        router.replace("/dungeon");
      }, 2000);

      return;
    }

    // Ataque do inimigo
    const enemyDamage = Math.floor(Math.random() * 10) + 1;

    let newPlayerHp = playerHp - enemyDamage;

    if (newPlayerHp < 0) newPlayerHp = 0;

    setPlayerHp(newPlayerHp);

    if (newPlayerHp <= 0) {
      setMessage("💀 Você foi derrotado!");

      setTimeout(() => {
        router.replace("/");
      }, 2000);

      return;
    }

    setMessage(
      `Você causou ${playerDamage} de dano!\nGoblin causou ${enemyDamage} de dano!`,
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚔️ Batalha</Text>

      <Text style={styles.hp}>❤️ Vida: {playerHp}</Text>

      <Text style={styles.hp}>👹 Vida do Goblin: {enemyHp}</Text>

      <Text style={styles.message}>{message}</Text>

      <Dice onRoll={attack} />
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
    marginBottom: 20,
  },

  hp: {
    fontSize: 22,
    color: "#fff",
    marginBottom: 10,
  },

  message: {
    fontSize: 18,
    color: "#fff",
    textAlign: "center",
    marginVertical: 30,
    minHeight: 60,
  },
});
