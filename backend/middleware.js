const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'jobhub_secret_2024';

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Нэвтрэх шаардлагатай' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Токен хүчингүй' });
  }
}

module.exports = { authMiddleware, JWT_SECRET };
