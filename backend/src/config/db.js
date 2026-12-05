//import 'dotenv/config';
//import pg from 'pg';
//export const pool = new pg.Pool({
  //connectionString: process.env.DATABASE_URL,
 // ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
//});
//export const query = (text, params) => pool.query(text, params);

import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  },
  max: 5
});

export const query = (text, params) => {
  return pool.query(text, params);
};
