const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { pool, initDB } = require('./db');

const app = express();
app.use(express.json());

// ─── POST /login ──────────────────────────────────────────────────────────────
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'usuario@esoft.com' && password === 'Abc123') {
    return res.status(200).json({ token: uuidv4() });
  }
  return res.status(401).json({ message: 'Credenciais inválidas.' });
});

// ─── GET /jogos ───────────────────────────────────────────────────────────────
app.get('/jogos', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM jogos ORDER BY id');
    return res.status(200).json(rows);
  } catch (err) {
    return res.status(500).json({ message: 'Erro interno.', error: err.message });
  }
});

// ─── GET /jogos/:id ───────────────────────────────────────────────────────────
app.get('/jogos/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM jogos WHERE id = $1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Jogo não encontrado.' });
    return res.status(200).json(rows[0]);
  } catch (err) {
    return res.status(500).json({ message: 'Erro interno.', error: err.message });
  }
});

// ─── POST /jogos ──────────────────────────────────────────────────────────────
app.post('/jogos', async (req, res) => {
  const { nome, tipo, nota, review } = req.body;
  if (!nome || !tipo || nota === undefined || !review) {
    return res.status(400).json({ message: 'Campos obrigatórios: nome, tipo, nota, review.' });
  }
  try {
    const { rows } = await pool.query(
      'INSERT INTO jogos (nome, tipo, nota, review) VALUES ($1, $2, $3, $4) RETURNING *',
      [nome, tipo, nota, review]
    );
    return res.status(201).json(rows[0]);
  } catch (err) {
    return res.status(500).json({ message: 'Erro interno.', error: err.message });
  }
});

// ─── PUT /jogos/:id ───────────────────────────────────────────────────────────
app.put('/jogos/:id', async (req, res) => {
  const { nome, tipo, nota, review } = req.body;
  if (!nome || !tipo || nota === undefined || !review) {
    return res.status(400).json({ message: 'Campos obrigatórios: nome, tipo, nota, review.' });
  }
  try {
    const { rows } = await pool.query(
      'UPDATE jogos SET nome=$1, tipo=$2, nota=$3, review=$4 WHERE id=$5 RETURNING *',
      [nome, tipo, nota, review, req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Jogo não encontrado.' });
    return res.status(200).json(rows[0]);
  } catch (err) {
    return res.status(500).json({ message: 'Erro interno.', error: err.message });
  }
});

// ─── DELETE /jogos/:id ────────────────────────────────────────────────────────
app.delete('/jogos/:id', async (req, res) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM jogos WHERE id = $1', [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ message: 'Jogo não encontrado.' });
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: 'Erro interno.', error: err.message });
  }
});

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

initDB()
  .then(() => {
    app.listen(PORT, () => console.log(`🎮 Games API rodando na porta ${PORT}`));
  })
  .catch(err => {
    console.error('❌ Falha ao conectar no banco:', err.message);
    process.exit(1);
  });

module.exports = app;
