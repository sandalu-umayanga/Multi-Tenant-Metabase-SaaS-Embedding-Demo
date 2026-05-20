const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error('Error acquiring client', err.stack);
  }
  console.log('Connected to PostgreSQL database');
  release();
});

// GET /api/users
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT u.*, t.name as tenant_name FROM app_user u JOIN tenant t ON u.public_id = t.id'
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// POST /api/metabase-auth
app.post('/api/metabase-auth', (req, res) => {
  const { tenant_id } = req.body;

  if (!tenant_id) {
    return res.status(400).json({ error: 'tenant_id is required' });
  }

  const METABASE_SITE_URL = process.env.METABASE_SITE_URL;
  const METABASE_SECRET_KEY = process.env.METABASE_SECRET_KEY;
  const METABASE_DASHBOARD_ID = process.env.METABASE_DASHBOARD_ID;

  if (!METABASE_SECRET_KEY || !METABASE_SITE_URL || !METABASE_DASHBOARD_ID) {
    return res.status(500).json({ error: 'Metabase configuration is missing' });
  }

  const payload = {
    resource: { dashboard: parseInt(METABASE_DASHBOARD_ID, 10) },
    params: {
      tenant_id: tenant_id
    },
    exp: Math.round(Date.now() / 1000) + (10 * 60) // 10 minute expiration
  };

  try {
    const token = jwt.sign(payload, METABASE_SECRET_KEY);
    const iframeUrl = `${METABASE_SITE_URL}/embed/dashboard/${token}#bordered=true&titled=true`;
    res.json({ iframeUrl });
  } catch (err) {
    console.error('Error generating Metabase token:', err);
    res.status(500).json({ error: 'Failed to generate token' });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
