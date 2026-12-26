require('dotenv').config();
const { Pool } = require('pg');
const sslFor = require('./ssl');
const logger = require('../utils/logger');

const connectionString = process.env.DATABASE_URL || '';

const pool = new Pool({
  connectionString,
  ssl: sslFor(connectionString),
  max: 5, // Keep low: each serverless instance opens its own pool
  idleTimeoutMillis: 5000,
  connectionTimeoutMillis: 10000,
});

pool.on('error', (err) => {
  logger.error('Unexpected pg pool error', err);
});

pool.on('connect', () => {
  logger.info('New PostgreSQL client connected');
});

module.exports = pool;
