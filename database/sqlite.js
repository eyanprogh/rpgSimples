import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("rpg.db");

// Cria as tabelas do banco
export function initDatabase() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS player (
      id INTEGER PRIMARY KEY NOT NULL,
      level INTEGER DEFAULT 1,
      xp INTEGER DEFAULT 0,
      gold INTEGER DEFAULT 0,
      hp INTEGER DEFAULT 100,
      attack INTEGER DEFAULT 10,
      defense INTEGER DEFAULT 5
    );

    CREATE TABLE IF NOT EXISTS inventory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item_name TEXT NOT NULL,
      quantity INTEGER DEFAULT 1
    );
  `);

  // Cria o jogador inicial caso não exista
  const player = db.getFirstSync("SELECT * FROM player LIMIT 1");

  if (!player) {
    db.runSync(
      `INSERT INTO player
      (level, xp, gold, hp, attack, defense)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [1, 0, 0, 100, 10, 5]
    );
  }
}

// Retorna os dados do jogador
export function getPlayer() {
  return db.getFirstSync("SELECT * FROM player LIMIT 1");
}

// Atualiza o jogador
export function updatePlayer(level, xp, gold, hp, attack, defense) {
  db.runSync(
    `UPDATE player
     SET level = ?, xp = ?, gold = ?, hp = ?, attack = ?, defense = ?
     WHERE id = 1`,
    [level, xp, gold, hp, attack, defense]
  );
}

// Adiciona item ao inventário
export function addItem(itemName) {
  const item = db.getFirstSync(
    "SELECT * FROM inventory WHERE item_name = ?",
    [itemName]
  );

  if (item) {
    db.runSync(
      "UPDATE inventory SET quantity = quantity + 1 WHERE id = ?",
      [item.id]
    );
  } else {
    db.runSync(
      "INSERT INTO inventory (item_name, quantity) VALUES (?, ?)",
      [itemName, 1]
    );
  }
}

// Lista todos os itens
export function getInventory() {
  return db.getAllSync("SELECT * FROM inventory");
}

// Remove um item
export function removeItem(id) {
  db.runSync("DELETE FROM inventory WHERE id = ?", [id]);
}

export default db;