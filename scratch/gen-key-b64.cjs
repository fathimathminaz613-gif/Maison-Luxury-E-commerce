const jwt = require('jsonwebtoken');

const JWT_SECRET_B64 = 'Xg3xFnWAlRZTrTaO9O3pUspW+JeCPWH4a+QGQCmoLkcRfH2w==';
const JWT_SECRET = Buffer.from(JWT_SECRET_B64, 'base64');
const PROJECT_REF = 'rmowgvtdtavfpjtwcwxc';

const payload = {
  role: 'anon',
  iss: 'supabase',
  ref: PROJECT_REF,
  iat: Math.floor(Date.now() / 1000),
  exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24 * 365 * 10)
};

try {
  const token = jwt.sign(payload, JWT_SECRET);
  console.log('✅ New Anon Key Generated (Base64 Decoded):');
  console.log(token);
} catch (err) {
  console.error('❌ Generation failed:', err.message);
}
