// ============================================================
// /api/contacto — recibir mensajes (público) + leerlos (admin)
// ============================================================
const express = require('express');
const { body, param, validationResult } = require('express-validator');
const db = require('../db/database');
const requireAuth = require('../middleware/auth');

const router = express.Router();

// ── POST /api/contacto  (público) → guardar mensaje ──
router.post('/',
  body('nombre').trim().isLength({ min: 1, max: 100 }).escape(),
  body('email').trim().isEmail().normalizeEmail(),
  body('telefono').optional({ checkFalsy: true }).trim().isLength({ max: 30 }).escape(),
  body('mensaje').trim().isLength({ min: 1, max: 1000 }).escape(),
  (req, res) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      return res.status(422).json({ ok: false, errores: errores.array() });
    }
    const { nombre, email, telefono, mensaje } = req.body;
    db.prepare('INSERT INTO contactos (nombre, email, telefono, mensaje) VALUES (?, ?, ?, ?)')
      .run(nombre, email, telefono || null, mensaje);
    res.status(201).json({ ok: true });
  }
);

// ── GET /api/contacto  (admin) → lista de mensajes ──
router.get('/', requireAuth, (req, res) => {
  const mensajes = db.prepare('SELECT * FROM contactos ORDER BY creado_en DESC').all();
  const noLeidos = db.prepare('SELECT COUNT(*) AS c FROM contactos WHERE leido = 0').get().c;
  res.json({ ok: true, mensajes, noLeidos });
});

// ── PATCH /api/contacto/:id/leido  (admin) ──
router.patch('/:id/leido', requireAuth, param('id').isInt(), (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) return res.status(422).json({ ok: false });
  db.prepare('UPDATE contactos SET leido = 1 WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

module.exports = router;
