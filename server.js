/*
    CITATIONS:
    - This server structure and route handling code is adapted from the CS 340 starter app:
      https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/app.js
    - The database query structure and route structure were adapted by the CS 340 starter app's setup to handling CRUD operations.
    - Additional CRUD operation setup for a library management system were adapted by GeeksforGeeks:
      https://www.geeksforgeeks.org/how-to-build-library-management-system-using-node-js/ and https://www.geeksforgeeks.org/library-management-system/ 
    - Node.js concepts inspired by W3Schools Node.js Tutorial:
      https://www.w3schools.com/nodejs/nodejs_intro.asp and https://www.w3schools.com/nodejs/nodejs_mysql.asp 
    - Node.js concepts and handling inspired by from TutorialsPoint Node.js guide:
      https://www.tutorialspoint.com/nodejs/ and https://www.tutorialspoint.com/nodejs/nodejs-mysql-get-started.htm 
*/

// Inspired from CS 340 starter app
const express = require('express'); 
const bodyParser = require('body-parser');
const { pool } = require('./dbConfig'); // My own database configuration
const app = express();
const PORT = 62315;

app.use(bodyParser.json());
app.use(express.static('public'));

/*
    CITATION:
    Routes for books (GET, POST, PUT, DELETE) inspired by the CS340 starter app code, W3Schools Node.js Tutorial, TutorialsPoint Node.js guide, 
    and GeeksforGeeks Library Management tutorial. This includes the overall route structure, database query structure, 
    and CRUD operation setup.
*/
// Original code: Adapted from the listed citations and then custom implementation for managing books in the library system.
// Routes for Books
// GET all books
app.get('/books', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM Books'); // Retrieve all records from the Books table
  res.json(rows);
});

// GET a single book by ID 
app.get('/books/:id', async (req, res) => {
  const { id } = req.params;   // Retrieve a specific book by its ID
  const [rows] = await pool.query('SELECT * FROM Books WHERE bookID = ?', [id]);
  res.json(rows[0]);
});

// POST a new book
app.post('/books', async (req, res) => {
  const { title, author, publication_year, genre, isbn, copy_available } = req.body; // Insert a new book record into the Books table
  await pool.query('INSERT INTO Books (title, author, publication_year, genre, isbn, copy_available) VALUES (?, ?, ?, ?, ?, ?)',
    [title, author, publication_year, genre, isbn, copy_available]);
  res.sendStatus(201);
});

// PUT (update) an existing book by ID
app.put('/books/:id', async (req, res) => {
  const { id } = req.params; // Update an existing book's details based on its ID
  const { title, author, publication_year, genre, isbn, copy_available } = req.body;
  await pool.query('UPDATE Books SET title = ?, author = ?, publication_year = ?, genre = ?, isbn = ?, copy_available = ? WHERE bookID = ?',
    [title, author, publication_year, genre, isbn, copy_available, id]);
  res.sendStatus(200);
});

// DELETE a book by ID
app.delete('/books/:id', async (req, res) => {
  const { id } = req.params; // Delete a book and its associated borrowings and fines 
  await pool.query('DELETE FROM Fines WHERE borrowingID in (select borrowingID from Borrowings where bookID = ?)', [id]);
  await pool.query('DELETE FROM Borrowings WHERE bookID = ?', [id]);
  await pool.query('DELETE FROM Books WHERE bookID = ?', [id]);
  res.sendStatus(200);
});

/*
    CITATION:
    Routes for members (GET, POST, PUT, DELETE) inspired by the CS340 starter app code, W3Schools Node.js Tutorial, TutorialsPoint Node.js guide, 
    and GeeksforGeeks Library Management tutorial. This includes the overall route structure, database query structure, 
    and CRUD operation setup.
*/
// Original code: Adapted from the listed citations and then and custom implementation for managing library members.
// Routes for Members
// GET all members
app.get('/members', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM Members'); // Retrieve all records from the Members table
  res.json(rows);
});

// GET a single member by ID
app.get('/members/:id', async (req, res) => {
  const { id } = req.params; // Retrieve a specific member by their ID
  const [rows] = await pool.query('SELECT * FROM Members WHERE memberID = ?', [id]);
  res.json(rows[0]);
});

// POST a new member
app.post('/members', async (req, res) => {
  const { name, email, phone_number, address, join_date } = req.body; // Insert a new member record into the Members table
  await pool.query('INSERT INTO Members (name, email, phone_number, address, join_date) VALUES (?, ?, ?, ?, ?)',
    [name, email, phone_number, address, join_date || new Date().toISOString().split('T')[0]]);
  res.sendStatus(201);
});

// PUT (update) an existing member by ID
app.put('/members/:id', async (req, res) => {
  const { id } = req.params; // Update an existing member's details based on their ID
  const { name, email, phone_number, address, join_date } = req.body;
  await pool.query('UPDATE Members SET name = ?, email = ?, phone_number = ?, address = ?, join_date = ? WHERE memberID = ?',
    [name, email, phone_number, address, join_date, id]);
  res.sendStatus(200);
});

// DELETE a member by ID
app.delete('/members/:id', async (req, res) => {
  const { id } = req.params; // Delete a member and their associated borrowings and fines
  await pool.query('DELETE FROM Fines WHERE borrowingID in (select borrowingID from Borrowings where memberID = ?)', [id]);
  await pool.query('DELETE FROM Borrowings WHERE memberID = ?', [id]);
  await pool.query('DELETE FROM Members WHERE memberID = ?', [id]);
  res.sendStatus(200);
});

/*
    CITATION:
    Routes for borrowings (GET, POST, PUT, DELETE) inspired by the CS340 starter app code, W3Schools Node.js Tutorial, TutorialsPoint Node.js guide, 
    and GeeksforGeeks Library Management tutorial. This includes the overall route structure, database query structure, 
    and CRUD operation setup.
*/
// Original code: Adapted from the listed citations and then custom implementation for managing borrowing records in the library system.
// Routes for Borrowings
// GET all borrowings
app.get('/borrowings', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM Borrowings');
  res.json(rows);
});

// GET a single borrowing by ID
app.get('/borrowings/:id', async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.query('SELECT * FROM Borrowings WHERE borrowingID = ?', [id]);
  res.json(rows[0]);
});

// POST a new borrowing
app.post('/borrowings', async (req, res) => {
  const { memberID, bookID, borrow_date, due_date, return_date, staffID } = req.body;  // Insert a new borrowing record into the Borrowings table
  await pool.query('INSERT INTO Borrowings (memberID, bookID, borrow_date, due_date, return_date, staffID) VALUES (?, ?, ?, ?, ?, ?)',
    [memberID, bookID, borrow_date, due_date, return_date, staffID]);
  res.sendStatus(201);
});

// PUT (update) an existing borrowing by ID
app.put('/borrowings/:id', async (req, res) => {
  const { id } = req.params;
  const { memberID, bookID, borrow_date, due_date, return_date, staffID } = req.body; // Update an existing borrowing record based on its borrowingID
  await pool.query('UPDATE Borrowings SET memberID = ?, bookID = ?, borrow_date = ?, due_date = ?, return_date = ?, staffID = ? WHERE borrowingID = ?',
    [memberID, bookID, borrow_date, due_date, return_date, staffID, id]);
  res.sendStatus(200);
});

// DELETE a borrowing by ID
app.delete('/borrowings/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM Fines WHERE borrowingID = ?', [id]); // First, delete related fines associated with this borrowing
  await pool.query('DELETE FROM Borrowings WHERE borrowingID = ?', [id]); // Then, delete the borrowing record itself
  res.sendStatus(200);
});

/*
    CITATION:
    Routes for fines (GET, POST, PUT, DELETE) inspired by the CS340 starter app code, W3Schools Node.js Tutorial, TutorialsPoint Node.js guide, 
    and GeeksforGeeks Library Management tutorial. This includes the overall route structure, database query structure, 
    and CRUD operation setup.
*/
// Original code: Adapted from the listed citations and then custom implementation for managing fines in the library system.
// Routes for Fines
// GET all fines
app.get('/fines', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM Fines'); // Retrieve all records from the Fines table
  res.json(rows);
});

// GET a single fine by ID
app.get('/fines/:id', async (req, res) => {
  const { id } = req.params; // Retrieve a specific fine by its fineID
  const [rows] = await pool.query('SELECT * FROM Fines WHERE fineID = ?', [id]);
  res.json(rows[0]); // Return the first matching fine
});

// POST a new fine
app.post('/fines', async (req, res) => {
  const { borrowingID, memberID, amount, paid_status } = req.body; // Insert a new fine record into the Fines table
  await pool.query('INSERT INTO Fines (borrowingID, memberID, amount, paid_status) VALUES (?, ?, ?, ?)',
    [borrowingID, memberID, amount, paid_status]);
  res.sendStatus(201);
});

// PUT (update) an existing fine by ID
// Update an existing fine's details based on its fineID
app.put('/fines/:id', async (req, res) => {
  const { id } = req.params;
  const { borrowingID, memberID, amount, paid_status } = req.body;
  await pool.query('UPDATE Fines SET borrowingID = ?, memberID = ?, amount = ?, paid_status = ? WHERE fineID = ?',
    [borrowingID, memberID, amount, paid_status, id]);
  res.sendStatus(200);
});


// DELETE a fine by ID
app.delete('/fines/:id', async (req, res) => {
  const { id } = req.params; // Delete a fine record by its fineID
  await pool.query('DELETE FROM Fines WHERE fineID = ?', [id]);
  res.sendStatus(200);
});

/*
    CITATION:
    Routes for staff (GET, POST, PUT, DELETE) inspired by the CS340 starter app code, W3Schools Node.js Tutorial, TutorialsPoint Node.js guide, 
    and GeeksforGeeks Library Management tutorial. This includes the overall route structure, database query structure, 
    and CRUD operation setup.
*/
// Original code: Adapted from the listed citations and then custom implementation for managing staff members in the library system.
// Routes for Staff
// GET all staff members
app.get('/staff', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM Staff');  // Retrieve all records from the Staff table
  res.json(rows);
});

// GET a single staff member by ID
app.get('/staff/:id', async (req, res) => {
  const { id } = req.params; // Retrieve a specific staff member by their staffID
  const [rows] = await pool.query('SELECT * FROM Staff WHERE staffID = ?', [id]);
  res.json(rows[0]); // Return the first matching staff member
});

// POST a new staff member
app.post('/staff', async (req, res) => {
  const { name, position, email, hire_date } = req.body; // Insert a new staff record into the Staff table
  await pool.query('INSERT INTO Staff (name, position, email, hire_date) VALUES (?, ?, ?, ?)',
    [name, position, email, hire_date]);
  res.sendStatus(201);
});

// PUT (update) an existing staff member by ID
app.put('/staff/:id', async (req, res) => {
  const { id } = req.params; // Update an existing staff member's details based on their staffID
  const { name, position, email, hire_date } = req.body;
  await pool.query('UPDATE Staff SET name = ?, position = ?, email = ?, hire_date = ? WHERE staffID = ?',
    [name, position, email, hire_date, id]);
  res.sendStatus(200);
});

// DELETE a staff member by ID
app.delete('/staff/:id', async (req, res) => {
  const { id } = req.params; // Delete a staff member and set their references in Borrowings to NULL
  await pool.query('UPDATE Borrowings SET staffID = null WHERE staffID = ?',[id])
  await pool.query('DELETE FROM Staff WHERE staffID = ?', [id]);
  res.sendStatus(200);
});

// Start the server and listen on the port
// Citation: Inspired by CS340 starter app and W3Schools Node.js Tutorial
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));











