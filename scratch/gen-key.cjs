const jwt = require('jsonwebtoken');

const JWT_SECRET = 'Xg3xFnWAlRZTrTaO9O3pUspW+JeCPWH4a+QGQCmoLkcRfH2w==';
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
  console.log('✅ New Anon Key Generated:');
  console.log(token);
} catch (err) {
  console.error('❌ Generation failed:', err.message);
}
