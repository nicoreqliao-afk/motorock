// ============================================================
// /api/auth — login del admin (JWT + bcrypt)
// El rate-limit estricto se aplica en server.js
// ============================================================
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');

const router = express.Router();

router.post('/login',
  body('password').isString().isLength({ min: 1, max: 200 }),
  (req, res) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      return res.status(422).json({ ok: false, error: 'Datos inválidos' });
    }

    const { password } = req.body;
    const hash = process.env.ADMIN_PASSWORD_HASH;

    if (!hash || !bcrypt.compareSync(password, hash)) {
      return res.status(401).json({ ok: false, error: 'Contraseña incorrecta' });
    }

    const token = jwt.sign({ rol: 'admin' }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ ok: true, token });
  }
);

module.exports = router;
