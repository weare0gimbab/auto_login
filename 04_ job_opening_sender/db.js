const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./jobs.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS jobs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      company TEXT,
      link TEXT UNIQUE
    )
  `);
});

function saveJobs(jobs) {
  const stmt = db.prepare(`
    INSERT OR IGNORE INTO jobs (title, company, link)
    VALUES (?, ?, ?)
  `);

  jobs.forEach((job) => {
    stmt.run(job.title, job.company, job.link);
  });

  stmt.finalize();
}

module.exports = { saveJobs };
