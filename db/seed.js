// ============================================================
// SEED — datos iniciales (categorías + productos + variantes)
// Idempotente: limpia y recarga. Ejecutar: npm run seed
// ============================================================
const db = require('./database');

const seed = db.transaction(() => {
  // limpiar (respeta orden por FKs)
  db.exec('DELETE FROM variantes; DELETE FROM productos; DELETE FROM categorias;');
  db.exec("DELETE FROM sqlite_sequence WHERE name IN ('variantes','productos','categorias');");

  // ── Categorías ──
  const insCat = db.prepare('INSERT INTO categorias (nombre, slug) VALUES (?, ?)');
  const cat = {};
  [
    ['Cascos', 'cascos'],
    ['Vestimenta', 'vestimenta'],
    ['Lubricantes', 'lubricantes'],
    ['Repuestos', 'repuestos'],
    ['Accesorios', 'accesorios'],
  ].forEach(([nombre, slug]) => { cat[slug] = insCat.run(nombre, slug).lastInsertRowid; });

  // ── Productos ──
  const insProd = db.prepare(`
    INSERT INTO productos
      (nombre, descripcion, precio, precio_original, categoria_id, imagen_url, slug, stock, destacado, activo)
    VALUES (@nombre, @descripcion, @precio, @precio_original, @categoria_id, @imagen_url, @slug, @stock, @destacado, 1)
  `);

  // ── CASCOS ──
  const p1 = insProd.run({
    nombre: 'Casco LS2 FF811 Vector II',
    descripcion: 'Casco integral de fibra HPFC con doble visera y antiempañante. Certificación ECE 22.06. Liviano, silencioso y con ventilación pensada para el calor del Maule.',
    precio: 199990, precio_original: 249990,
    categoria_id: cat.cascos,
    imagen_url: 'https://images.pexels.com/photos/163210/motorcycles-race-helmets-pilots-163210.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'casco-ls2-ff811-vector-ii', stock: 12, destacado: 1,
  }).lastInsertRowid;

  const p_bell = insProd.run({
    nombre: 'Casco Bell Doble Propósito',
    descripcion: 'Casco adventure doble propósito de Bell. Ideal para ciudad, carretera y off-road. Máxima protección, excelente ventilación y diseño agresivo de nivel internacional. Certificación ECE.',
    precio: 229990, precio_original: null,
    categoria_id: cat.cascos,
    imagen_url: 'https://images.pexels.com/photos/1715002/pexels-photo-1715002.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'casco-bell-doble-proposito', stock: 6, destacado: 0,
  }).lastInsertRowid;

  // ── VESTIMENTA ──
  const p2 = insProd.run({
    nombre: 'Chaqueta Komine JK-150 Protect Mesh',
    descripcion: 'Chaqueta de malla con protecciones CE en hombros, codos y espalda. Ventilada para verano, con ajustes en cintura y puños. Ideal ciudad y ruta.',
    precio: 129990, precio_original: null,
    categoria_id: cat.vestimenta,
    imagen_url: 'https://images.pexels.com/photos/30794231/pexels-photo-30794231.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'chaqueta-komine-jk150-protect-mesh', stock: 8, destacado: 0,
  }).lastInsertRowid;

  const p_invictus = insProd.run({
    nombre: 'Chaqueta Octane Invictus 4 Estaciones',
    descripcion: 'Chaqueta 4 estaciones con protección nivel 2 en hombros, codos y espalda. Membrana impermeable, sistema de ventilación y ajustes en brazos, cintura y puños. Múltiples bolsillos y detalles reflectivos.',
    precio: 169990, precio_original: null,
    categoria_id: cat.vestimenta,
    imagen_url: 'https://images.pexels.com/photos/2519374/pexels-photo-2519374.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'chaqueta-octane-invictus-4-estaciones', stock: 10, destacado: 0,
  }).lastInsertRowid;

  const p_hurricane = insProd.run({
    nombre: 'Chaqueta Octane Hurricane 4 Estaciones',
    descripcion: 'Chaqueta 4 estaciones de estilo robusto con protección nivel 2 en hombros, codos y espalda. Membrana impermeable, ventilación y ajuste perfecto para ciudad y touring.',
    precio: 159990, precio_original: null,
    categoria_id: cat.vestimenta,
    imagen_url: 'https://images.pexels.com/photos/1174996/pexels-photo-1174996.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'chaqueta-octane-hurricane-4-estaciones', stock: 7, destacado: 0,
  }).lastInsertRowid;

  const p_kmz_pantalon = insProd.run({
    nombre: 'Pantalón KMZ Atlantic Touring',
    descripcion: 'Pantalón touring diseño adventure en color verde/negro. Cómodo, resistente, ideal para viajes y uso diario. Estilo adventure pensado para quien vive la ruta sin límites.',
    precio: 89990, precio_original: null,
    categoria_id: cat.vestimenta,
    imagen_url: 'https://images.pexels.com/photos/2611686/pexels-photo-2611686.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'pantalon-kmz-atlantic-touring', stock: 9, destacado: 0,
  }).lastInsertRowid;

  // ── LUBRICANTES ──
  insProd.run({
    nombre: 'Aceite Motul 7100 10W40 4T 1L',
    descripcion: 'Aceite 100% sintético Ester Core para motores 4 tiempos. Máxima protección, respuesta de motor y duración. Norma JASO MA2.',
    precio: 24990, precio_original: null,
    categoria_id: cat.lubricantes,
    imagen_url: 'https://images.pexels.com/photos/4480505/pexels-photo-4480505.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'aceite-motul-7100-10w40-4t-1l', stock: 40, destacado: 0,
  });

  // ── ACCESORIOS ──
  const p_botas = insProd.run({
    nombre: 'Cubre Botas Komine RK-034',
    descripcion: 'Protección impermeable para tus botas en rutas bajo la lluvia. Liviano, fácil de guardar y con ajuste seguro. Ideal para invierno y viajes touring.',
    precio: 24990, precio_original: null,
    categoria_id: cat.accesorios,
    imagen_url: 'https://images.pexels.com/photos/1124466/pexels-photo-1124466.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'cubre-botas-komine-rk034', stock: 15, destacado: 0,
  }).lastInsertRowid;

  insProd.run({
    nombre: 'Stickers Decorativos Moto',
    descripcion: 'Nuevos modelos decorativos para personalizar tu moto, casco y maletas. Diseños: Harley Davidson, Girl Power, Marvel, Bajaj, Alpinestars y más. Excelente calidad y diseños llamativos.',
    precio: 3990, precio_original: null,
    categoria_id: cat.accesorios,
    imagen_url: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1000',
    slug: 'stickers-decorativos-moto', stock: 50, destacado: 0,
  });

  // ── Variantes ──
  const insVar = db.prepare('INSERT INTO variantes (producto_id, tipo, valor, hex, stock) VALUES (?, ?, ?, ?, ?)');

  // Casco LS2: colores
  [['Negro mate', '#1a1a1a', 4], ['Azul', '#0066b1', 3], ['Blanco', '#f4f5f7', 3], ['Titanio', '#7c8088', 2]]
    .forEach(([valor, hex, stock]) => insVar.run(p1, 'color', valor, hex, stock));

  // Casco Bell: colores
  [['Negro', '#1a1a1a', 2], ['Blanco', '#f4f5f7', 2], ['Gris', '#6b7280', 2]]
    .forEach(([valor, hex, stock]) => insVar.run(p_bell, 'color', valor, hex, stock));

  // Chaqueta Komine: tallas
  [['S', 1], ['M', 3], ['L', 2], ['XL', 1], ['XXL', 1]]
    .forEach(([valor, stock]) => insVar.run(p2, 'talla', valor, null, stock));

  // Chaqueta Octane Invictus: tallas
  [['S', 2], ['M', 3], ['L', 3], ['XL', 2], ['XXL', 0]]
    .forEach(([valor, stock]) => insVar.run(p_invictus, 'talla', valor, null, stock));

  // Chaqueta Octane Hurricane: tallas
  [['S', 1], ['M', 2], ['L', 2], ['XL', 1], ['XXL', 1]]
    .forEach(([valor, stock]) => insVar.run(p_hurricane, 'talla', valor, null, stock));

  // Pantalón KMZ Atlantic: tallas
  [['S', 2], ['M', 3], ['L', 2], ['XL', 2]]
    .forEach(([valor, stock]) => insVar.run(p_kmz_pantalon, 'talla', valor, null, stock));

  // Cubre Botas Komine: tallas
  [['S/M', 6], ['L/XL', 6], ['XXL', 3]]
    .forEach(([valor, stock]) => insVar.run(p_botas, 'talla', valor, null, stock));
});

seed();
const n = db.prepare('SELECT COUNT(*) AS c FROM productos').get().c;
console.log(`✅ Seed completo: ${n} productos cargados.`);
process.exit(0);
