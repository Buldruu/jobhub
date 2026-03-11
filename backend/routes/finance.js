const router = require('express').Router();
const { getDb } = require('../database');
const { authMiddleware } = require('../middleware');

// GET /api/finance/summary
router.get('/summary', authMiddleware, (req, res) => {
  const db = getDb();
  const userId = req.user.id;

  const orlogo = db.prepare("SELECT COALESCE(SUM(amount),0) as total FROM finance WHERE user_id=? AND type='orlogo'").get(userId).total;
  const zarlaga = db.prepare("SELECT COALESCE(SUM(amount),0) as total FROM finance WHERE user_id=? AND type='zarlaga'").get(userId).total;
  const shiljuuleg = db.prepare("SELECT COALESCE(SUM(amount),0) as total FROM finance WHERE user_id=? AND type='shiljuuleg'").get(userId).total;
  const barilt = db.prepare("SELECT COALESCE(SUM(amount),0) as total FROM finance WHERE user_id=? AND type='barilt'").get(userId).total;
  const uldegdel = orlogo - zarlaga - shiljuuleg;

  res.json({ uldegdel, orlogo, zarlaga, shiljuuleg, barilt });
});

// GET /api/finance/transactions
router.get('/transactions', authMiddleware, (req, res) => {
  const db = getDb();
  const { type } = req.query;
  let query = 'SELECT * FROM finance WHERE user_id = ?';
  const params = [req.user.id];
  if (type) { query += ' AND type = ?'; params.push(type); }
  query += ' ORDER BY created_at DESC LIMIT 50';
  res.json(db.prepare(query).all(...params));
});

// POST /api/finance
router.post('/', authMiddleware, (req, res) => {
  const { type, amount, tailbar } = req.body;
  if (!type || !amount) return res.status(400).json({ error: 'Төрөл болон дүн шаардлагатай' });

  const db = getDb();
  const result = db.prepare('INSERT INTO finance (user_id, type, amount, tailbar) VALUES (?, ?, ?, ?)').run(req.user.id, type, parseFloat(amount), tailbar || '');
  res.status(201).json(db.prepare('SELECT * FROM finance WHERE id = ?').get(result.lastInsertRowid));
});

// DELETE /api/finance/:id
router.delete('/:id', authMiddleware, (req, res) => {
  const db = getDb();
  const item = db.prepare('SELECT * FROM finance WHERE id = ?').get(req.params.id);
  if (!item) return res.status(404).json({ error: 'Бичлэг олдсонгүй' });
  if (item.user_id !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ error: 'Зөвшөөрөл байхгүй' });
  db.prepare('DELETE FROM finance WHERE id = ?').run(req.params.id);
  res.json({ message: 'Устгагдлаа' });
});

module.exports = router;
