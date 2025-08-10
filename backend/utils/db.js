// backend/db.js
const mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "saiful",
});

db.connect((err) => {
  if (err) throw err;
  console.log('✅ Connected to MySQL database');
});

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "reliable_seduce",
//   password: "*zU.)99+vj8i",
//   database: "reliable_seduce",
// });

// db.connect((err) => {
//   if (err) throw err;
//   console.log('✅ Connected to MySQL database');
// });

module.exports = db;  
