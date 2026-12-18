// config/db.js
//
// This file sets up ONE shared connection pool to MS SQL Server.
// A "pool" keeps a few connections open and ready, instead of opening
// and closing a new connection for every query (which would be slow).
//
// Every other file that needs the database does:
//   const { getPool } = require("../config/db");
//   const pool = await getPool();

const sql = require("mssql");

// Read the connection settings from the .env file (loaded in server.js).
const dbConfig = {
  server: process.env.DB_SERVER,
  port: Number(process.env.DB_PORT) || 1433,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    // "encrypt" is required by Azure SQL; for a local SQL Server it can be false.
    encrypt: process.env.DB_ENCRYPT === "true",
    // Allows self-signed certificates on a local development SQL Server.
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === "true",
  },
};

// We keep a single promise so that if several parts of the app ask for the
// pool at the same time, they all reuse the same connection attempt.
let poolPromise = null;

/**
 * Returns a ready-to-use connection pool.
 * The pool is created only once and then reused for every request.
 */
function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(dbConfig);
  }
  return poolPromise;
}

module.exports = { sql, getPool };
