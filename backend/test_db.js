const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: 3306
});

console.log(`Attempting to connect to ${process.env.DB_HOST}:3306 as ${process.env.DB_USER}...`);

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        process.exit(1);
    }
    console.log('Connected to MySQL server successfully!');

    connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`, (err, results) => {
        if (err) {
            console.error('Error creating database:', err);
        } else {
            console.log(`Database ${process.env.DB_NAME} checked/created.`);
        }
        connection.end();
    });
});
