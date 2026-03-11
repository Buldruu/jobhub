const router = require('express').Router();
const { getDb } = require('../database');
const { authMiddleware } = require('../middleware');

// GET /api/jobs?type=ajil&chiglel=IT&q=search
router.get('/', (req, res) => {
  const { type, chiglel, q, limit = 50, offset = 0 } = req.query;
  const db = getDb();

  let query = 'SELECT * FROM jobs WHERE status = "active"';
  const params = [];

  if (type) { query += ' AND type = ?'; params.push(type); }
  if (chiglel && chiglel !== 'Бүгд') { query += ' AND chiglel = ?'; params.push(chiglel); }
  if (q) { query += ' AND (garchig LIKE ? OR baiguulgiin_ner LIKE ? OR chadvar LIKE ?)'; params.push(`%${q}%`, `%${q}%`, `%${q}%`); }

  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(parseInt(limit), parseInt(offset));

  const jobs = db.prepare(query).all(...params);
  const total = db.prepare('SELECT COUNT(*) as count FROM jobs WHERE status = "active"' + (type ? ' AND type = ?' : '')).get(type || undefined)?.count || 0;

  res.json({ jobs, total });
});

// GET /api/jobs/:id
router.get('/:id', (req, res) => {
  const db = getDb();
  const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(req.params.id);
  if (!job) return res.status(404).json({ error: 'Зар олдсонгүй' });
  res.json(job);
});

// POST /api/jobs
router.post('/', authMiddleware, (req, res) => {
  const { type, garchig, baiguulgiin_ner, chiglel, chadvar, turshlaga, hayg, huseh_medleg, tsalin, huls, hugatsaa, urdchilgaa_huls, une_hansh, nemelt } = req.body;
  if (!garchig) return res.status(400).json({ error: 'Гарчиг шаардлагатай' });

  const db = getDb();
  const result = db.prepare(`
    INSERT INTO jobs (type, poster_type, poster_id, garchig, baiguulgiin_ner, chiglel, chadvar, turshlaga, hayg, huseh_medleg, tsalin, huls, hugatsaa, urdchilgaa_huls, une_hansh, nemelt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    type || 'ajil',
    req.user.role === 'company' ? 'company' : 'user',
    req.user.id,
    garchig, baiguulgiin_ner, chiglel, chadvar, turshlaga, hayg, huseh_medleg, tsalin, huls, hugatsaa, urdchilgaa_huls, une_hansh, nemelt
  );

  const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(job);
});

// PUT /api/jobs/:id
router.put('/:id', authMiddleware, (req, res) => {
  const db = getDb();
  const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(req.params.id);
  if (!job) return res.status(404).json({ error: 'Зар олдсонгүй' });
  if (job.poster_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Зөвшөөрөл байхгүй' });
  }

  const { garchig, baiguulgiin_ner, chiglel, chadvar, turshlaga, hayg, huseh_medleg, tsalin, huls, hugatsaa, une_hansh, nemelt, status } = req.body;
  db.prepare(`UPDATE jobs SET garchig=?, baiguulgiin_ner=?, chiglel=?, chadvar=?, turshlaga=?, hayg=?, huseh_medleg=?, tsalin=?, huls=?, hugatsaa=?, une_hansh=?, nemelt=?, status=? WHERE id=?`)
    .run(garchig, baiguulgiin_ner, chiglel, chadvar, turshlaga, hayg, huseh_medleg, tsalin, huls, hugatsaa, une_hansh, nemelt, status || job.status, req.params.id);

  res.json(db.prepare('SELECT * FROM jobs WHERE id = ?').get(req.params.id));
});

// DELETE /api/jobs/:id
router.delete('/:id', authMiddleware, (req, res) => {
  const db = getDb();
  const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(req.params.id);
  if (!job) return res.status(404).json({ error: 'Зар олдсонгүй' });
  if (job.poster_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Зөвшөөрөл байхгүй' });
  }
  db.prepare('DELETE FROM jobs WHERE id = ?').run(req.params.id);
  res.json({ message: 'Зар устгагдлаа' });
});

// POST /api/jobs/:id/apply
router.post('/:id/apply', authMiddleware, (req, res) => {
  const db = getDb();
  const existing = db.prepare('SELECT id FROM applications WHERE job_id = ? AND user_id = ?').get(req.params.id, req.user.id);
  if (existing) return res.status(400).json({ error: 'Та өмнө нь хүсэлт илгээсэн байна' });

  db.prepare('INSERT INTO applications (job_id, user_id) VALUES (?, ?)').run(req.params.id, req.user.id);
  res.json({ message: 'Хүсэлт амжилттай илгээгдлээ' });
});

// GET /api/jobs/my/applications
router.get('/my/applications', authMiddleware, (req, res) => {
  const db = getDb();
  const apps = db.prepare(`
    SELECT a.*, j.garchig, j.baiguulgiin_ner, j.chiglel, j.hayg
    FROM applications a JOIN jobs j ON a.job_id = j.id
    WHERE a.user_id = ? ORDER BY a.created_at DESC
  `).all(req.user.id);
  res.json(apps);
});

module.exports = router;
