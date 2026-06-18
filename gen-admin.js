// ============================================================
// Genera/actualiza el hash de la contraseña del admin en .env
// Uso:  node gen-admin.js MiContraseñaSegura
// ============================================================
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const password = process.argv[2];
if (!password) {
  console.error('❌ Uso: node gen-admin.js TU_CONTRASEÑA');
  process.exit(1);
}

const envPath = path.join(__dirname, '.env');
let env = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';

function setVar(name, value) {
  const line = `${name}=${value}`;
  const re = new RegExp(`^${name}=.*$`, 'm');
  env = re.test(env) ? env.replace(re, line) : (env + (env.endsWith('\n') || env === '' ? '' : '\n') + line + '\n');
}

const hash = bcrypt.hashSync(password, 10);
setVar('ADMIN_PASSWORD_HASH', hash);
if (!/^JWT_SECRET=.+$/m.test(env)) setVar('JWT_SECRET', crypto.randomBytes(48).toString('hex'));
if (!/^PORT=.+$/m.test(env)) setVar('PORT', '3000');

fs.writeFileSync(envPath, env);
console.log('✅ .env actualizado. Contraseña de admin lista.');
