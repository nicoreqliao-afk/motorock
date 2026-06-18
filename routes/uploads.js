// ============================================================
// /api/uploads — subir imagen de producto (admin)
// multer: solo imágenes, máx 5MB, nombre sanitizado (uuid)
// ============================================================
const express = require('express');
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const requireAuth = require('../middleware/auth');

const router = express.Router();

const TIPOS_OK = ['image/jpeg', 'image/png', 'image/webp'];

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'public', 'uploads')),
  filename: (req, file, cb) => {
    const ext = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' }[file.mimetype] || '.img';
    cb(null, uuidv4() + ext);   // nunca el nombre original del cliente
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },   // 5 MB
  fileFilter: (req, file, cb) => {
    if (TIPOS_OK.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Solo se permiten imágenes JPG, PNG o WEBP'));
  },
});

router.post('/', requireAuth, (req, res) => {
  upload.single('imagen')(req, res, (err) => {
    if (err) return res.status(400).json({ ok: false, error: err.message });
    if (!req.file) return res.status(400).json({ ok: false, error: 'No se recibió ninguna imagen' });
    res.json({ ok: true, url: '/uploads/' + req.file.filename });
  });
});

module.exports = router;
