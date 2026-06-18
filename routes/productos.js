// ============================================================
// /api/productos — público (lectura) + admin (escritura)
// SQL siempre con prepared statements (anti SQL-injection)
// ============================================================
const express = require('express');
const { body, param, validationResult } = require('express-validator');
const db = require('../db/database');
const requireAuth = require('../middleware/auth');

const router = express.Router();

// helper: corta si hay errores de validación
function checkValidation(req, res) {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    res.status(422).json({ ok: false, errores: errores.array() });
    return false;
  }
  return true;
}

// ── GET /api/productos  → lista de activos + categoría ──
router.get('/', (req, res) => {
  const productos = db.prepare(`
    SELECT p.*, c.nombre AS categoria_nombre, c.slug AS categoria_slug
    FROM productos p
    LEFT JOIN categorias c ON c.id = p.categoria_id
    WHERE p.activo = 1
    ORDER BY p.destacado DESC, p.creado_en DESC
  `).all();
  res.json({ ok: true, productos });
});

// ── GET /api/productos/:id  → producto + variantes ──
router.get('/:id', param('id').isInt(), (req, res) => {
  if (!checkValidation(req, res)) return;

  const producto = db.prepare(`
    SELECT p.*, c.nombre AS categoria_nombre, c.slug AS categoria_slug
    FROM productos p
    LEFT JOIN categorias c ON c.id = p.categoria_id
    WHERE p.id = ?
  `).get(req.params.id);

  if (!producto) return res.status(404).json({ ok: false, error: 'Producto no encontrado' });

  producto.variantes = db.prepare('SELECT id, tipo, valor, hex, stock FROM variantes WHERE producto_id = ?').all(producto.id);
  res.json({ ok: true, producto });
});

// ── Validaciones compartidas para crear/editar ──
const validarProducto = [
  body('nombre').trim().isLength({ min: 2, max: 140 }),
  body('descripcion').optional().trim().isLength({ max: 2000 }),
  body('precio').isInt({ min: 0 }),
  body('precio_original').optional({ nullable: true }).isInt({ min: 0 }),
  body('categoria_id').optional({ nullable: true }).isInt(),
  body('imagen_url').optional({ nullable: true }).trim().isLength({ max: 500 }),
  body('stock').optional().isInt({ min: 0 }),
  body('destacado').optional().isBoolean(),
  body('variantes').optional().isArray(),
];

// helper: guarda variantes (reemplaza las existentes)
function guardarVariantes(productoId, variantes) {
  db.prepare('DELETE FROM variantes WHERE producto_id = ?').run(productoId);
  if (!Array.isArray(variantes)) return;
  const ins = db.prepare('INSERT INTO variantes (producto_id, tipo, valor, hex, stock) VALUES (?, ?, ?, ?, ?)');
  for (const v of variantes) {
    if (!v || !v.valor) continue;
    ins.run(productoId, v.tipo || 'color', String(v.valor).slice(0, 60), v.hex || null, Number(v.stock) || 0);
  }
}

// ── POST /api/productos  (admin) → crear ──
router.post('/', requireAuth, validarProducto, (req, res) => {
  if (!checkValidation(req, res)) return;
  const b = req.body;
  const slug = (b.slug || b.nombre).toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);

  const result = db.transaction(() => {
    const info = db.prepare(`
      INSERT INTO productos (nombre, descripcion, precio, precio_original, categoria_id, imagen_url, slug, stock, destacado, activo)
      VALUES (@nombre, @descripcion, @precio, @precio_original, @categoria_id, @imagen_url, @slug, @stock, @destacado, 1)
    `).run({
      nombre: b.nombre,
      descripcion: b.descripcion || null,
      precio: b.precio,
      precio_original: b.precio_original || null,
      categoria_id: b.categoria_id || null,
      imagen_url: b.imagen_url || null,
      slug,
      stock: b.stock || 0,
      destacado: b.destacado ? 1 : 0,
    });
    guardarVariantes(info.lastInsertRowid, b.variantes);
    return info.lastInsertRowid;
  })();

  res.status(201).json({ ok: true, id: result });
});

// ── PUT /api/productos/:id  (admin) → editar ──
router.put('/:id', requireAuth, param('id').isInt(), validarProducto, (req, res) => {
  if (!checkValidation(req, res)) return;
  const existe = db.prepare('SELECT id FROM productos WHERE id = ?').get(req.params.id);
  if (!existe) return res.status(404).json({ ok: false, error: 'Producto no encontrado' });

  const b = req.body;
  db.transaction(() => {
    db.prepare(`
      UPDATE productos SET
        nombre = @nombre, descripcion = @descripcion, precio = @precio,
        precio_original = @precio_original, categoria_id = @categoria_id,
        imagen_url = @imagen_url, stock = @stock, destacado = @destacado
      WHERE id = @id
    `).run({
      id: req.params.id,
      nombre: b.nombre,
      descripcion: b.descripcion || null,
      precio: b.precio,
      precio_original: b.precio_original || null,
      categoria_id: b.categoria_id || null,
      imagen_url: b.imagen_url || null,
      stock: b.stock || 0,
      destacado: b.destacado ? 1 : 0,
    });
    if (b.variantes !== undefined) guardarVariantes(req.params.id, b.variantes);
  })();

  res.json({ ok: true });
});

// ── DELETE /api/productos/:id  (admin) → soft delete ──
router.delete('/:id', requireAuth, param('id').isInt(), (req, res) => {
  if (!checkValidation(req, res)) return;
  db.prepare('UPDATE productos SET activo = 0 WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

module.exports = router;
