// dbConfig.js
var mysql = require('mysql2');

var pool = mysql.createPool({
  connectionLimit: 10,
  host: 'classmysql.engr.oregonstate.edu',
  user: '',          // Replace with your ONID username
  password: '',      // Replace with your MySQL password
  database: ''        // Replace with your ONID username
});

module.exports.pool = pool.promise();

