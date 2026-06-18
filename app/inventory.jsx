import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import { getInventory } from "../database/sqlite";

export default function Inventory() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadInventory();
  }, []);

  function loadInventory() {
    const inventory = getInventory();
    setItems(inventory);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎒 Inventário</Text>

      {items.length === 0 ? (
        <Text style={styles.empty}>
          Seu inventário está vazio.
        </Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.itemText}>
                {item.item_name}
              </Text>

              <Text style={styles.quantity}>
                x{item.quantity}
              </Text>
            </View>
          )}
        />
      )}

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
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  empty: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
  },

  item: {
    backgroundColor: "#444",
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  itemText: {
    color: "#fff",
    fontSize: 18,
  },

  quantity: {
    color: "#ffd700",
    fontSize: 18,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#4a7aff",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});