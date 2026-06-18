// ============================================================
// /api/categorias — lista pública de categorías
// ============================================================
const express = require('express');
const db = require('../db/database');

const router = express.Router();

router.get('/', (req, res) => {
  const categorias = db.prepare(`
    SELECT c.id, c.nombre, c.slug, COUNT(p.id) AS total
    FROM categorias c
    LEFT JOIN productos p ON p.categoria_id = c.id AND p.activo = 1
    GROUP BY c.id
    ORDER BY c.nombre
  `).all();
  res.json({ ok: true, categorias });
});

module.exports = router;
