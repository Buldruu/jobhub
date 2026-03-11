const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'jobhub.db');

let db;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
  }
  return db;
}

function initDatabase() {
  const db = getDb();

  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user', -- 'user', 'admin', 'company'
      ovog TEXT,
      ner TEXT,
      chadvar TEXT,
      turshlaga TEXT,
      hayg TEXT,
      cv_path TEXT,
      chiglel TEXT,
      tsalin TEXT,
      nemelt TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Companies table
  db.exec(`
    CREATE TABLE IF NOT EXISTS companies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      baiguulgiin_ner TEXT NOT NULL,
      alban_tushaal TEXT,
      chadvar TEXT,
      turshlaga TEXT,
      hayg TEXT,
      chiglel TEXT,
      tsalin TEXT,
      nemelt TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);

  // Job listings (Ажил зар)
  db.exec(`
    CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL DEFAULT 'ajil', -- 'ajil', 'ajilchin', 'dadlaga', 'surgalt'
      poster_type TEXT NOT NULL DEFAULT 'company', -- 'company', 'user'
      poster_id INTEGER NOT NULL,
      garchig TEXT NOT NULL,
      baiguulgiin_ner TEXT,
      chiglel TEXT,
      chadvar TEXT,
      turshlaga TEXT,
      hayg TEXT,
      huseh_medleg TEXT,
      tsalin TEXT,
      huls TEXT,
      hugatsaa TEXT,
      urdchilgaa_huls TEXT,
      une_hansh TEXT,
      nemelt TEXT,
      status TEXT DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Applications (Өргөдөл)
  db.exec(`
    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      job_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      status TEXT DEFAULT 'pending', -- 'pending', 'accepted', 'rejected'
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (job_id) REFERENCES jobs(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);

  // Finance table (Санхүү)
  db.exec(`
    CREATE TABLE IF NOT EXISTS finance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      type TEXT NOT NULL, -- 'orlogo', 'zarlaga', 'shiljuuleg', 'barilt'
      amount REAL NOT NULL,
      tailbar TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);

  // Seed default admin and sample data
  const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@jobhub.mn');
  if (!adminExists) {
    const hashedAdmin = bcrypt.hashSync('admin123', 10);
    db.prepare(`INSERT INTO users (email, password, role, ovog, ner) VALUES (?, ?, ?, ?, ?)`).run(
      'admin@jobhub.mn', hashedAdmin, 'admin', 'Системийн', 'Админ'
    );

    const hashedUser = bcrypt.hashSync('user123', 10);
    const userId = db.prepare(`INSERT INTO users (email, password, role, ovog, ner, chadvar, turshlaga, hayg, chiglel, tsalin) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
      'user@jobhub.mn', hashedUser, 'user', 'Болд', 'Батаа', 'React, Node.js', '3 жил', 'Улаанбаатар', 'IT', '2,000,000'
    ).lastInsertRowid;

    const companyId = db.prepare(`INSERT INTO users (email, password, role) VALUES (?, ?, ?)`).run(
      'company@jobhub.mn', bcrypt.hashSync('company123', 10), 'company'
    ).lastInsertRowid;

    db.prepare(`INSERT INTO companies (user_id, baiguulgiin_ner, alban_tushaal, chadvar, turshlaga, hayg, chiglel, tsalin) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(
      companyId, 'Монгол Технологи ХХК', 'Хөгжүүлэгч', 'JavaScript, React', '2+ жил', 'Улаанбаатар, СБД', 'IT', '3,000,000-5,000,000'
    );

    // Sample jobs
    const sampleJobs = [
      { type: 'ajil', poster_type: 'company', poster_id: companyId, garchig: 'Frontend Хөгжүүлэгч', baiguulgiin_ner: 'Монгол Технологи ХХК', chiglel: 'IT', chadvar: 'React, JavaScript, HTML/CSS', turshlaga: '2+ жил', hayg: 'Улаанбаатар, СБД', huseh_medleg: 'React болон TypeScript мэдлэгтэй', tsalin: '3,000,000-5,000,000', nemelt: 'Эрүүл мэндийн даатгал, амралтын мөнгө' },
      { type: 'ajil', poster_type: 'company', poster_id: companyId, garchig: 'Backend Хөгжүүлэгч', baiguulgiin_ner: 'Монгол Технологи ХХК', chiglel: 'IT', chadvar: 'Node.js, PostgreSQL', turshlaga: '3+ жил', hayg: 'Улаанбаатар', huseh_medleg: 'Node.js болон SQL мэдлэгтэй', tsalin: '4,000,000-6,000,000', nemelt: 'Алсаас ажиллах боломжтой' },
      { type: 'ajil', poster_type: 'company', poster_id: companyId, garchig: 'UI/UX Дизайнер', baiguulgiin_ner: 'Голомт Банк', chiglel: 'Дизайн', chadvar: 'Figma, Adobe XD', turshlaga: '2+ жил', hayg: 'Улаанбаатар, БЗД', huseh_medleg: 'Figma болон дизайн системийн мэдлэг', tsalin: '2,500,000-4,000,000', nemelt: 'Бүрэн цагийн ажил' },
      { type: 'ajilchin', poster_type: 'company', poster_id: companyId, garchig: 'Бизнес Аналитик хайж байна', baiguulgiin_ner: 'Эрдэнэт Үйлдвэр', chiglel: 'Санхүү', chadvar: 'Excel, SQL, Python', turshlaga: '5+ жил', hayg: 'Эрдэнэт', huseh_medleg: 'Өгөгдлийн шинжилгээний туршлага', tsalin: '4,500,000-7,000,000', nemelt: 'Орон сууцны тэтгэмж' },
      { type: 'ajilchin', poster_type: 'user', poster_id: userId, garchig: 'Fullstack Хөгжүүлэгч хайж байна', baiguulgiin_ner: 'Хувь хүн', chiglel: 'IT', chadvar: 'React, Node.js, MongoDB', turshlaga: '3 жил', hayg: 'Улаанбаатар', huseh_medleg: 'Fullstack веб хөгжүүлэлтийн мэдлэг', tsalin: '3,500,000', nemelt: '', huls: '3,500,000', hugatsaa: 'Тогтмол' },
      { type: 'dadlaga', poster_type: 'company', poster_id: companyId, garchig: 'IT Дадлагажигч', baiguulgiin_ner: 'Монгол Технологи ХХК', chiglel: 'IT', chadvar: 'HTML, CSS, JavaScript', turshlaga: 'Шаардлагагүй', hayg: 'Улаанбаатар', huseh_medleg: 'Программчлалын үндсэн мэдлэг', tsalin: '500,000-800,000', nemelt: '3 сарын хөтөлбөр' },
      { type: 'dadlaga', poster_type: 'company', poster_id: companyId, garchig: 'Маркетингийн Дадлага', baiguulgiin_ner: 'Голомт Банк', chiglel: 'Маркетинг', chadvar: 'SMM, Canva', turshlaga: 'Шаардлагагүй', hayg: 'Улаанбаатар', huseh_medleg: 'Социал медиагийн мэдлэг', tsalin: '400,000', nemelt: '2 сар' },
      { type: 'surgalt', poster_type: 'company', poster_id: companyId, garchig: 'React.js Сургалт', baiguulgiin_ner: 'Code Academy MN', chiglel: 'IT', chadvar: '', turshlaga: '', hayg: 'Улаанбаатар / Онлайн', huseh_medleg: 'JavaScript мэдэх', une_hansh: '350,000', nemelt: '8 долоо хоног, 3 хоног/7 цаг' },
      { type: 'surgalt', poster_type: 'company', poster_id: companyId, garchig: 'Data Science Сургалт', baiguulgiin_ner: 'MUST ICT', chiglel: 'IT', chadvar: '', turshlaga: '', hayg: 'Онлайн', huseh_medleg: 'Python үндэс мэдэх', une_hansh: '500,000', nemelt: '12 долоо хоног' },
    ];

    for (const job of sampleJobs) {
      db.prepare(`INSERT INTO jobs (type, poster_type, poster_id, garchig, baiguulgiin_ner, chiglel, chadvar, turshlaga, hayg, huseh_medleg, tsalin, huls, hugatsaa, une_hansh, nemelt) 
        VALUES (@type, @poster_type, @poster_id, @garchig, @baiguulgiin_ner, @chiglel, @chadvar, @turshlaga, @hayg, @huseh_medleg, @tsalin, @huls, @hugatsaa, @une_hansh, @nemelt)`
      ).run(job);
    }

    // Sample finance
    db.prepare(`INSERT INTO finance (user_id, type, amount, tailbar) VALUES (?, ?, ?, ?)`).run(userId, 'orlogo', 3000000, 'Цалин - Аравдугаар сар');
    db.prepare(`INSERT INTO finance (user_id, type, amount, tailbar) VALUES (?, ?, ?, ?)`).run(userId, 'zarlaga', 500000, 'Түрээс');
    db.prepare(`INSERT INTO finance (user_id, type, amount, tailbar) VALUES (?, ?, ?, ?)`).run(userId, 'shiljuuleg', 200000, 'Гэр бүлд шилжүүлэг');
    db.prepare(`INSERT INTO finance (user_id, type, amount, tailbar) VALUES (?, ?, ?, ?)`).run(userId, 'barilt', 1000000, 'Хуримтлал');

    console.log('✅ Database seeded with sample data');
    console.log('   Admin: admin@jobhub.mn / admin123');
    console.log('   User:  user@jobhub.mn / user123');
    console.log('   Company: company@jobhub.mn / company123');
  }

  return db;
}

module.exports = { getDb, initDatabase };
