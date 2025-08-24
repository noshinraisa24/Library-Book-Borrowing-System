-- Team members: Noshin Raisa, Natalia Zaitseva, Jacob Alicea
-- Group number 112

-- 1. Retrieve all Book IDs and Titles 
SELECT bookID, title FROM Books;

-- 2. Retrieve all Members for a List Members page
SELECT memberID, name, email, phone_number, address, join_date FROM Members;

-- 3. Retrieve all Borrowings with Book and Member details
SELECT Borrowings.borrowingID, Books.title AS book, Members.name AS member, 
       Borrowings.borrow_date, Borrowings.due_date, Borrowings.return_date
FROM Borrowings
INNER JOIN Books ON Borrowings.bookID = Books.bookID
INNER JOIN Members ON Borrowings.memberID = Members.memberID
ORDER BY Borrowings.due_date;

-- 4. Retrieve a specific Member's details for updating
SELECT memberID, name, email, phone_number, address, join_date 
FROM Members 
WHERE memberID = :memberIDInput;

-- 5. Retrieve all Staff Names and Positions 
SELECT staffID, name, position FROM Staff;

-- 6. Retrieve all unpaid Fines for a specific Member
SELECT fineID, amount, paid_status 
FROM Fines 
WHERE memberID = :memberIDInput AND paid_status = FALSE;

-- 7. Insert a new Book
INSERT INTO Books (title, author, publication_year, genre, isbn, copy_available)
VALUES (:titleInput, :authorInput, :yearInput, :genreInput, :isbnInput, :copiesInput);

-- 8. Insert a new Member
INSERT INTO Members (name, email, phone_number, address)
VALUES (:nameInput, :emailInput, :phoneInput, :addressInput);

-- 9. Insert a new Staff Member
INSERT INTO Staff (name, position, email, hire_date)
VALUES (:nameInput, :positionInput, :emailInput, :hireDateInput);

-- 10. Add a new Borrowing record 
INSERT INTO Borrowings (bookID, memberID, borrow_date, due_date, staffID)
VALUES (:bookIDInput, :memberIDInput, :borrowDateInput, :dueDateInput, :staffIDInput);

-- 11. Add a new Fine for a Member
INSERT INTO Fines (borrowingID, memberID, amount)
VALUES (:borrowingIDInput, :memberIDInput, :amountInput);

-- 12. Update a Book's availability 
UPDATE Books 
SET copy_available = copy_available - 1 
WHERE bookID = :bookIDInput AND copy_available > 0;

-- 13. Update a Member's contact information
UPDATE Members 
SET name = :nameInput, email = :emailInput, phone_number = :phoneInput, address = :addressInput
WHERE memberID = :memberIDInput;

-- 14. Update a Staff Member's contact information and position
UPDATE Staff
SET name = :nameInput, position = :positionInput, email = :emailInput
WHERE staffID = :staffIDInput;

-- 15. Update the return date in Borrowings when a book is returned
UPDATE Borrowings 
SET return_date = :returnDateInput 
WHERE borrowingID = :borrowingIDInput;

-- 16. Delete a Book record
DELETE FROM Books 
WHERE bookID = :bookIDInput;

-- 17. Delete a Member record 
DELETE FROM Members 
WHERE memberID = :memberIDInput;

-- 18. Delete a Staff record
DELETE FROM Staff
WHERE staffID = :staffIDInput;

-- 19. Delete a Borrowing record
DELETE FROM Borrowings
WHERE borrowingID = :borrowingIDInput;

-- 20. Delete a Fine record
DELETE FROM Fines 
WHERE fineID = :fineIDInput;
