// ============================================================
// Conexión SQLite (better-sqlite3) + init de esquema
// ============================================================
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const db = new Database(path.join(__dirname, 'motorock.db'));

// Rendimiento + integridad
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Crea las tablas si no existen (idempotente)
const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
db.exec(schema);

module.exports = db;
