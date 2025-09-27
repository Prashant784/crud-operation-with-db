const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "12345",  
  database: "testDB"
});


connection.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("Connected to MySQL");
  

  const creationQuery = `
    CREATE TABLE IF NOT EXISTS Students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL
    )
  `;
  connection.execute(creationQuery, (err) => {
    if (err) console.error("Table creation failed:", err);
    else console.log("Students table ready");
  });
});

module.exports = connection;
