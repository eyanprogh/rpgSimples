import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Accelerometer } from "expo-sensors";

export default function Dice({ onRoll }) {
  const [value, setValue] = useState("🎲");
  const [rolling, setRolling] = useState(false);
  const [lastShake, setLastShake] = useState(0);

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);

    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      const force = Math.sqrt(x * x + y * y + z * z);

      // Detecta uma sacudida
      if (force > 2) {
        const now = Date.now();

        // Evita várias rolagens consecutivas
        if (now - lastShake > 1500 && !rolling) {
          setLastShake(now);
          rollDice();
        }
      }
    });

    return () => subscription.remove();
  }, [lastShake, rolling]);

  function rollDice() {
    setRolling(true);

    let count = 0;

    const interval = setInterval(() => {
      setValue(Math.floor(Math.random() * 20) + 1);
      count++;

      if (count >= 10) {
        clearInterval(interval);

        const result = Math.floor(Math.random() * 20) + 1;
        setValue(result);
        setRolling(false);

        if (onRoll) {
          onRoll(result);
        }
      }
    }, 100);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sacuda o celular!</Text>

      <View style={styles.dice}>
        <Text style={styles.number}>{value}</Text>
      </View>

      <Text style={styles.info}>
        Role um D20 balançando o aparelho.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  dice: {
    width: 120,
    height: 120,
    borderRadius: 20,
    borderWidth: 3,
    justifyContent: "center",
    alignItems: "center",
  },

  number: {
    fontSize: 50,
    fontWeight: "bold",
  },

  info: {
    marginTop: 20,
    fontSize: 16,
  },
});