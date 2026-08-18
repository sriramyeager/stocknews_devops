// ============================================
// STOCK NEWS BACKEND - Express REST API
// ============================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// --- Database connection pool ---
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'stocknews',
});

// --- Health check (used by Kubernetes / load balancers) ---
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'stocknews-backend' });
});

// --- GET all companies ---
app.get('/api/companies', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM companies ORDER BY name');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch companies' });
  }
});

// --- GET news for a specific company by symbol ---
app.get('/api/news/:symbol', async (req, res) => {
  const { symbol } = req.params;
  try {
    const result = await pool.query(
      `SELECT n.id, n.title, n.summary, n.sentiment, n.source, n.published_at
       FROM news_articles n
       JOIN companies c ON c.id = n.company_id
       WHERE c.symbol = $1
       ORDER BY n.published_at DESC`,
      [symbol.toUpperCase()]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

// --- POST add a new news article (used by an AI ingestion job) ---
app.post('/api/news', async (req, res) => {
  const { symbol, title, summary, sentiment, source } = req.body;
  try {
    const company = await pool.query('SELECT id FROM companies WHERE symbol = $1', [symbol]);
    if (company.rows.length === 0) {
      return res.status(404).json({ error: 'Company not found' });
    }
    const result = await pool.query(
      `INSERT INTO news_articles (company_id, title, summary, sentiment, source)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [company.rows[0].id, title, summary, sentiment, source]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add news' });
  }
});

app.listen(PORT, () => {
  console.log(`Stock News backend running on port ${PORT}`);
});
