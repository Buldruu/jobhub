const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../database');
const { authMiddleware, JWT_SECRET } = require('../middleware');

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email болон нууц үг шаардлагатай' });

  const db = getDb();
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Email эсвэл нууц үг буруу байна' });
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  const { password: _, ...userSafe } = user;
  res.json({ token, user: userSafe });
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { email, password, role = 'user', ovog, ner } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email болон нууц үг шаардлагатай' });

  const db = getDb();
  const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (exists) return res.status(400).json({ error: 'Энэ email бүртгэлтэй байна' });

  const hashed = bcrypt.hashSync(password, 10);
  const result = db.prepare('INSERT INTO users (email, password, role, ovog, ner) VALUES (?, ?, ?, ?, ?)').run(email, hashed, role, ovog || '', ner || '');

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  const { password: _, ...userSafe } = user;
  res.status(201).json({ token, user: userSafe });
});

// GET /api/auth/me
router.get('/me', authMiddleware, (req, res) => {
  const db = getDb();
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'Хэрэглэгч олдсонгүй' });
  const { password: _, ...userSafe } = user;
  res.json(userSafe);
});

// PUT /api/auth/profile
router.put('/profile', authMiddleware, (req, res) => {
  const { ovog, ner, chadvar, turshlaga, hayg, chiglel, tsalin, nemelt } = req.body;
  const db = getDb();
  db.prepare(`UPDATE users SET ovog=?, ner=?, chadvar=?, turshlaga=?, hayg=?, chiglel=?, tsalin=?, nemelt=? WHERE id=?`)
    .run(ovog, ner, chadvar, turshlaga, hayg, chiglel, tsalin, nemelt, req.user.id);
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  const { password: _, ...userSafe } = user;
  res.json(userSafe);
});

module.exports = router;
