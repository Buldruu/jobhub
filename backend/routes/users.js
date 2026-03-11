const router = require('express').Router();
const { getDb } = require('../database');
const { authMiddleware } = require('../middleware');

function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Зөвхөн админ хандах боломжтой' });
  next();
}

// GET /api/users - admin only
router.get('/', authMiddleware, adminOnly, (req, res) => {
  const db = getDb();
  const users = db.prepare('SELECT id, email, role, ovog, ner, created_at FROM users ORDER BY created_at DESC').all();
  res.json(users);
});

// DELETE /api/users/:id - admin only
router.delete('/:id', authMiddleware, adminOnly, (req, res) => {
  const db = getDb();
  db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);
  res.json({ message: 'Хэрэглэгч устгагдлаа' });
});

// GET /api/users/stats - admin only
router.get('/stats', authMiddleware, adminOnly, (req, res) => {
  const db = getDb();
  const totalUsers = db.prepare("SELECT COUNT(*) as c FROM users WHERE role='user'").get().c;
  const totalCompanies = db.prepare("SELECT COUNT(*) as c FROM users WHERE role='company'").get().c;
  const totalJobs = db.prepare("SELECT COUNT(*) as c FROM jobs WHERE status='active'").get().c;
  const totalApplications = db.prepare("SELECT COUNT(*) as c FROM applications").get().c;
  res.json({ totalUsers, totalCompanies, totalJobs, totalApplications });
});

module.exports = router;
