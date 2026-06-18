-- ============================================================
-- MOTOROCK — ESQUEMA DE BASE DE DATOS (SQLite)
-- IF NOT EXISTS: seguro de ejecutar en cada arranque
-- ============================================================

CREATE TABLE IF NOT EXISTS categorias (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  slug   TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS productos (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre          TEXT NOT NULL,
  descripcion     TEXT,
  precio          INTEGER NOT NULL,
  precio_original INTEGER,
  categoria_id    INTEGER REFERENCES categorias(id) ON DELETE SET NULL,
  imagen_url      TEXT,
  slug            TEXT UNIQUE,
  stock           INTEGER DEFAULT 0,
  destacado       INTEGER DEFAULT 0,
  activo          INTEGER DEFAULT 1,
  creado_en       TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS variantes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  producto_id INTEGER REFERENCES productos(id) ON DELETE CASCADE,
  tipo        TEXT,            -- 'color' | 'talla'
  valor       TEXT,
  hex         TEXT,            -- solo para tipo='color'
  stock       INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS contactos (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre    TEXT,
  email     TEXT,
  telefono  TEXT,
  mensaje   TEXT,
  leido     INTEGER DEFAULT 0,
  creado_en TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_productos_categoria ON productos(categoria_id);
CREATE INDEX IF NOT EXISTS idx_variantes_producto  ON variantes(producto_id);
