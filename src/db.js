const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL && process.env.DATABASE_URL.includes('localhost')
    ? false
    : { rejectUnauthorized: false }
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS jogos (
      id      SERIAL PRIMARY KEY,
      nome    VARCHAR(255) NOT NULL,
      tipo    VARCHAR(100) NOT NULL,
      nota    INTEGER      NOT NULL,
      review  TEXT         NOT NULL
    );
  `);

  const { rowCount } = await pool.query('SELECT 1 FROM jogos LIMIT 1');
  if (rowCount === 0) {
    await pool.query(`
      INSERT INTO jogos (nome, tipo, nota, review) VALUES
        ('The Legend of Zelda', 'Aventura', 10, 'Um clássico absoluto.'),
        ('FIFA 23',             'Esporte',   7, 'Bom para jogar com amigos.');
    `);
    console.log('✅ Dados iniciais inseridos.');
  }
}

module.exports = { pool, initDB };
