// ============================================================
// MOTOROCK — Servidor Express
// ============================================================
require('dotenv').config();
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const config = require('./config');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Seguridad: headers HTTP ──
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc:  ["'self'"],
      styleSrc:   ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc:    ["'self'", 'https://fonts.gstatic.com'],
      imgSrc:     ["'self'", 'data:', 'https://images.pexels.com', 'https://*.pexels.com'],
      connectSrc: ["'self'"],
      objectSrc:  ["'none'"],
      frameAncestors: ["'self'"],
    },
  },
  crossOriginEmbedderPolicy: false,   // permite imágenes de Pexels
}));

// ── Seguridad: rate limit general ──
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,   // 15 min
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
}));

// ── Parseo de JSON (límite chico = menos superficie de ataque) ──
app.use(express.json({ limit: '1mb' }));

// ── Config pública para el frontend ──
app.get('/api/config', (req, res) => {
  res.json({
    nombre: config.nombre,
    whatsapp: config.whatsapp,
    direccion: config.direccion,
    ciudad: config.ciudad,
    email: config.email,
    horario: config.horario,
    instagram: config.instagram,
  });
});

// ── Rate limit estricto SOLO para login (anti brute-force) ──
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, standardHeaders: true, legacyHeaders: false });
app.use('/api/auth/login', loginLimiter);

// ── Rutas API ──
app.use('/api/auth',       require('./routes/auth'));
app.use('/api/productos',  require('./routes/productos'));
app.use('/api/categorias', require('./routes/categorias'));
app.use('/api/contacto',   require('./routes/contacto'));
app.use('/api/uploads',    require('./routes/uploads'));

// ── Archivos estáticos ──
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

// ── 404 para API desconocida ──
app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Endpoint no encontrado' }));

// ── Fallback: cualquier otra ruta → home ──
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => {
  console.log(`\n🏍️  MotoRock corriendo en http://localhost:${PORT}`);
  console.log(`   Admin: http://localhost:${PORT}/admin\n`);
});
