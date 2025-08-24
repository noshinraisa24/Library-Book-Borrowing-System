/*
    CITATIONS:
    - This server structure and route handling code is adapted from the CS 340 starter app:
      * https://github.com/osu-cs340-ecampus/nodejs-starter-app/tree/main/Step%208%20-%20Dynamically%20Updating%20Data 
      * https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/README.md 
      * https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/public/js/add_person.js 
      * https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/public/js/delete_person.js
      * https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/public/js/update_person.js 
    - The database query structure and route structure were adapted by the CS 340 starter app's setup to handling CRUD operations.
    - Additional CRUD operation setup for a library management system were adapted by GeeksforGeeks:
      https://www.geeksforgeeks.org/how-to-build-library-management-system-using-node-js/ and https://www.geeksforgeeks.org/library-management-system/ 
    - Node.js concepts inspired by W3Schools Node.js Tutorial:
      https://www.w3schools.com/nodejs/nodejs_intro.asp and https://www.w3schools.com/nodejs/nodejs_mysql.asp 
    - Node.js concepts and handling inspired by from TutorialsPoint Node.js guide:
      https://www.tutorialspoint.com/nodejs/ and https://www.tutorialspoint.com/nodejs/nodejs-mysql-get-started.htm 
*/


// CITATION:
// The event listener setup and DOM logic are adapted by the CS 340 starter app's route handling.:
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/README.md 

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('booksTable')) {
    fetchBooks();  // Fetch and display books data
    document.getElementById('addBookForm').addEventListener('submit', addBook); // Handle book form submission
    const infoButton = document.getElementById('infoButton');
    const infoPopup = document.getElementById('infoPopup');

 /* Function for setting up the info button popup */
    if (infoPopup) {
      infoPopup.style.display = 'block';


      if (infoButton) {
        infoButton.addEventListener('click', () => {
          if (infoPopup.style.display === 'block') {
            infoPopup.style.display = 'none';
          } else {
            infoPopup.style.display = 'block';
          }
        });
      }
    }
  }
  if (document.getElementById('membersTable')) {
    fetchMembers(); // Fetch and display members data
    document.getElementById('addMemberForm').addEventListener('submit', addMember); // Handle member form submission
    const infoButton = document.getElementById('infoButton');
    const infoPopup = document.getElementById('infoPopup');


    if (infoPopup) {
      infoPopup.style.display = 'block';


      if (infoButton) {
        infoButton.addEventListener('click', () => {
          if (infoPopup.style.display === 'block') {
            infoPopup.style.display = 'none';
          } else {
            infoPopup.style.display = 'block';
          }
        });
      }
    }
  }
  if (document.getElementById('borrowingsTable')) {
    fetchBorrowings(); // Fetch and display borrowings data
    document.getElementById('addBorrowingForm').addEventListener('submit', addBorrowing); // Handle borrowing form submission
    const infoButton = document.getElementById('infoButton');
    const infoPopup = document.getElementById('infoPopup');


    if (infoPopup) {
      infoPopup.style.display = 'block';


      if (infoButton) {
        infoButton.addEventListener('click', () => {
          if (infoPopup.style.display === 'block') {
            infoPopup.style.display = 'none';
          } else {
            infoPopup.style.display = 'block';
          }
        });
      }
    }
  }
  if (document.getElementById('finesTable')) {
    fetchFines(); // Fetch and display fines data
    document.getElementById('addFineForm').addEventListener('submit', addFine); // Handle fine form submission
    const infoButton = document.getElementById('infoButton');
    const infoPopup = document.getElementById('infoPopup');


    if (infoPopup) {
      infoPopup.style.display = 'block';


      if (infoButton) {
        infoButton.addEventListener('click', () => {
          if (infoPopup.style.display === 'block') {
            infoPopup.style.display = 'none';
          } else {
            infoPopup.style.display = 'block';
          }
        });
      }
    }
  }
  if (document.getElementById('staffTable')) {
    fetchStaff(); // Fetch and display staff data
    document.getElementById('addStaffForm').addEventListener('submit', addStaff); // Handle staff form submission
    const infoButton = document.getElementById('infoButton');
    const infoPopup = document.getElementById('infoPopup');


    if (infoPopup) {
      infoPopup.style.display = 'block';


      if (infoButton) {
        infoButton.addEventListener('click', () => {
          if (infoPopup.style.display === 'block') {
            infoPopup.style.display = 'none';
          } else {
            infoPopup.style.display = 'block';
          }
        });
      }
    }
  }
});


// CITATION:
// This section for fetching and displaying books and logic for adding, updating and deleting is adapted from the CS 340 starter app's CRUD operation handling:
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/tree/main/Step%208%20-%20Dynamically%20Updating%20Data 
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/README.md
// Node.js concepts and MySQL integration in this script were adapted by the following W3Schools tutorials:
// https://www.w3schools.com/nodejs/nodejs_intro.asp
// https://www.w3schools.com/nodejs/nodejs_mysql.asp
/* Books Functions */
// Function to fetch the list of books from the server and display them in a table
function fetchBooks() {
  fetch('/books') // Send a GET request to the '/books' endpoint
    .then(response => response.json())
    .then(books => {
      const tbody = document.getElementById('booksTable').querySelector('tbody'); // Get the table body element
      tbody.innerHTML = ''; // Clear existing rows
      // Loop through the list of books and create a row for each book
      books.forEach(book => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${book.bookID}</td>
          <td>${book.title}</td>
          <td>${book.author}</td>
          <td>${book.publication_year}</td>
          <td>${book.genre}</td>
          <td>${book.isbn}</td>
          <td>${book.copy_available}</td>
          <td>
            <button onclick="editBook(${book.bookID})">Edit</button>
            <button onclick="deleteBook(${book.bookID})">Delete</button>
          </td>
        `;
        tbody.appendChild(row); // Populate the row with book details and buttons for editing and deleting
      });
    });
}

/* Handle adding or updating a book */
function addBook(event) {
  event.preventDefault(); // Get the book ID from the hidden input field
  const bookID = document.getElementById('bookID').value; 
  // Collect the book data from the form inputs
  const bookData = {
    title: document.getElementById('title').value,
    author: document.getElementById('author').value,
    publication_year: document.getElementById('publication_year').value,
    genre: document.getElementById('genre').value,
    isbn: document.getElementById('isbn').value,
    copy_available: document.getElementById('copy_available').value,
  };
  // If there's a book ID, update the existing book
  if (bookID) {
    fetch(`/books/${bookID}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookData),
    }).then(response => {
      if (response.ok) {
        fetchBooks(); // Refresh the book list after the update
        document.getElementById('addBookForm').reset(); // Reset the form fields
        document.getElementById('bookID').value = ''; // Clear the hidden book ID field
        // Reset the submit button text to 'Add'
        const addButton = document.querySelector('#addBookForm button[type="submit"]');
        if (addButton) {
          addButton.textContent = 'Add';
        }
      }
    });
  } else {
    // If no book ID, add a new book (POST request)
    fetch('/books', {
      method: 'POST', // Use the POST method for creating a new book
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookData),
    }).then(response => {
      if (response.ok) {
        fetchBooks(); // Refresh the book list after adding the new book
        document.getElementById('addBookForm').reset(); // Reset the form fields
      }
    });
  }
}


/* Function to populate the form fields with existing book data for editing */
function editBook(bookID) {
  fetch(`/books/${bookID}`) // Send a GET request to fetch the book details by ID
    .then(response => response.json())
    .then(book => {
      // Populate the form fields with the book's existing data
      document.getElementById('bookID').value = book.bookID;
      document.getElementById('title').value = book.title;
      document.getElementById('author').value = book.author;
      document.getElementById('publication_year').value = book.publication_year;
      document.getElementById('genre').value = book.genre;
      document.getElementById('isbn').value = book.isbn;
      document.getElementById('copy_available').value = book.copy_available;
      // Change the submit button text to 'Update' for editing mode
      const addButton = document.querySelector('#addBookForm button[type="submit"]');
      if (addButton) {
        addButton.textContent = 'Update';
      }
    });
}

/* Function to delete a book by its ID */
function deleteBook(bookID) {
  fetch(`/books/${bookID}`, { method: 'DELETE' }) // Send a DELETE request to the server
    .then(response => {
      if (response.ok) fetchBooks(); // Refresh the book list after successful deletion
    });
}

// CITATION:
// This section for fetching and displaying members and logic for adding, updating and borrowing is adapted from the CS 340 starter app's CRUD operation handling:
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/tree/main/Step%208%20-%20Dynamically%20Updating%20Data 
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/README.md 
// Node.js concepts and MySQL integration in this script were adapted by the following W3Schools tutorials:
// https://www.w3schools.com/nodejs/nodejs_intro.asp
// https://www.w3schools.com/nodejs/nodejs_mysql.asp
// Additional help for library management system functionality was from GeeksforGeeks:
// https://www.geeksforgeeks.org/library-management-system/
/* Fetch and display the list of members from the server */
function fetchMembers() {
  fetch('/members') // Send a GET request to the '/members' endpoint
    .then(response => response.json())
    .then(members => {
      const tbody = document.getElementById('membersTable').querySelector('tbody');
      tbody.innerHTML = '';
      // Loop through the list of members and create a row for each member
      members.forEach(member => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${member.memberID}</td>
          <td>${member.name}</td>
          <td>${member.email}</td>
          <td>${member.phone_number}</td>
          <td>${member.address}</td>
          <td>${formatDate(member.join_date)}</td>
          <td>
            <button onclick="editMember(${member.memberID})">Edit</button>
            <button onclick="deleteMember(${member.memberID})">Delete</button>
          </td>
        `; // Populate the row with member details and buttons for editing and deleting
        tbody.appendChild(row);
      });
    });
}
/* Handle adding or updating a member */
function addMember(event) {
  event.preventDefault();
  const memberID = document.getElementById('memberID').value; // Get the member ID from the hidden input field
  // Collect the member data from the form inputs
  const memberData = {
    name: document.getElementById('member_name').value,
    email: document.getElementById('member_email').value,
    phone_number: document.getElementById('member_phone').value,
    address: document.getElementById('member_address').value,
    join_date: document.getElementById('join_date').value || new Date().toISOString().split('T')[0]
  };
  // If there's a member ID, update the existing member
  if (memberID) {
    fetch(`/members/${memberID}`, {
      method: 'PUT', // Use the PUT method for updating
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(memberData),
    }).then(response => {
      if (response.ok) {
        fetchMembers(); // Refresh the member list after the update
        document.getElementById('addMemberForm').reset(); // Reset the form fields
        document.getElementById('memberID').value = ''; // Clear the hidden member ID field
        // Reset the submit button text to 'Add'
        const addButton = document.querySelector('#addMemberForm button[type="submit"]');
        if (addButton) {
          addButton.textContent = 'Add';
        }
      }
    });
  } else {
    // If no member ID, add a new member (POST request)
    fetch('/members', {
      method: 'POST', // Use the POST method for creating a new member
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(memberData),
    }).then(response => {
      if (response.ok) {
        fetchMembers(); // Refresh the member list after adding the new member
        document.getElementById('addMemberForm').reset(); // Reset the form fields
      }
    });
  }
}
/* Function to populate the form fields with existing member data for editing */
function editMember(memberID) {
  fetch(`/members/${memberID}`) // Send a GET request to fetch the member details by ID
    .then(response => response.json())
    .then(member => {
      document.getElementById('memberID').value = member.memberID; // Populate the form fields with the member's existing data
      document.getElementById('member_name').value = member.name;
      document.getElementById('member_email').value = member.email;
      document.getElementById('member_phone').value = member.phone_number;
      document.getElementById('member_address').value = member.address;
      document.getElementById('join_date').value = formatDate(member.join_date);
      const addButton = document.querySelector('#addMemberForm button[type="submit"]'); 
      if (addButton) {
        addButton.textContent = 'Update';
      }
    });
}
/* Function to delete a member by their ID */
function deleteMember(memberID) {
  fetch(`/members/${memberID}`, { method: 'DELETE' }) // Send a DELETE request to the server
    .then(response => {
      if (response.ok) fetchMembers(); // Refresh the member list after successful deletion
    });
}

// CITATION:
// This section for fetching and displaying borrowing and logic for adding, updating and deleting is adapted from the CS 340 starter app's CRUD operation handling:
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/tree/main/Step%208%20-%20Dynamically%20Updating%20Data 
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/README.md 
// Node.js concepts and MySQL integration in this script were adapted by the following W3Schools tutorials:
// https://www.w3schools.com/nodejs/nodejs_intro.asp
// https://www.w3schools.com/nodejs/nodejs_mysql.asp
// Additional help for library management system functionality was from GeeksforGeeks:
// https://www.geeksforgeeks.org/library-management-system/
/* Fetch and display the list of borrowings from the server */
function fetchBorrowings() {
  makeBooks('book_id'); // Populate the book dropdown with available books
  makeMembers('member_id'); // Populate the member dropdown with available members
  makeStaff('staff_id'); // Populate the staff dropdown with available staff
  fetch('/borrowings') // Send a GET request to the '/borrowings' endpoint
    .then(response => response.json())
    .then(borrowings => {
      const tbody = document.getElementById('borrowingsTable').querySelector('tbody');
      tbody.innerHTML = '';
      // Loop through the list of borrowings and create a row for each borrowing record
      borrowings.forEach(borrowing => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${borrowing.borrowingID}</td>
          <td>${borrowing.memberID}</td>
          <td>${borrowing.bookID}</td>
          <td>${formatDate(borrowing.borrow_date)}</td>
          <td>${formatDate(borrowing.due_date)}</td>
          <td>${formatDate(borrowing.return_date) || 'Not returned'}</td>
          <td>${borrowing.staffID || 'N/A'}</td>
          <td>
            <button onclick="editBorrowing(${borrowing.borrowingID})">Edit</button>
            <button onclick="deleteBorrowing(${borrowing.borrowingID})">Delete</button>
          </td>
        `; // Populate the row with borrowing details and buttons for editing and deleting
        tbody.appendChild(row);
      });
    });
}
/* Handle adding or updating a borrowing record */
function addBorrowing(event) {
  event.preventDefault();
  const borrowingID = document.getElementById('borrowingID').value;
  // Collect the borrowing data from the form inputs
  const borrowingData = {
    memberID: document.getElementById('member_id').value,
    bookID: document.getElementById('book_id').value,
    borrow_date: document.getElementById('borrow_date').value,
    due_date: document.getElementById('due_date').value,
    return_date: document.getElementById('return_date').value,
    staffID: document.getElementById('staff_id').value || null // Set staffID to null if not provided
  };
  // If there's a borrowing ID, update the existing borrowing record
  if (borrowingID) {
    fetch(`/borrowings/${borrowingID}`, {
      method: 'PUT', // Use the PUT method for updating
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(borrowingData),
    }).then(response => {
      if (response.ok) {
        fetchBorrowings(); // Refresh the borrowings list after the update
        document.getElementById('addBorrowingForm').reset();
        document.getElementById('borrowingID').value = '';
        const addButton = document.querySelector('#addBorrowingForm button[type="submit"]'); // Reset the submit button text to 'Add'
        if (addButton) {
          addButton.textContent = 'Add';
        }
      }
    });
  } else {
    // If no borrowing ID, add a new borrowing record (POST request)
    fetch('/borrowings', {
      method: 'POST', // Use the POST method for creating a new record
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(borrowingData),
    }).then(response => {
      if (response.ok) {
        fetchBorrowings(); // Refresh the borrowings list after adding the new record
        document.getElementById('addBorrowingForm').reset();
      }
    });
  }
}
/* Function to populate the form fields with existing borrowing data for editing */
function editBorrowing(borrowingID) {
  makeBooks('book_id'); // Populate the book dropdown with available books
  makeMembers('member_id'); // Populate the member dropdown with available members
  fetch(`/borrowings/${borrowingID}`) // Send a GET request to fetch the borrowing details by ID
    .then(response => response.json())
    .then(borrowing => {
      console.log(borrowing.borrow_date) // Log the borrow date for debugging
      // Populate the form fields with the borrowing's existing data
      document.getElementById('borrowingID').value = borrowing.borrowingID;
      document.getElementById('member_id').value = borrowing.memberID;
      document.getElementById('book_id').value = borrowing.bookID;
      document.getElementById('borrow_date').value = formatDate(borrowing.borrow_date);
      document.getElementById('due_date').value = formatDate(borrowing.due_date);
      document.getElementById('return_date').value = formatDate(borrowing.return_date);
      document.getElementById('staff_id').value = borrowing.staffID;
      // Change the submit button text to 'Update' for editing mode
      const addButton = document.querySelector('#addBorrowingForm button[type="submit"]');
      if (addButton) {
        addButton.textContent = 'Update';
      }
    });
}
/* Function to delete a borrowing record by its ID */
function deleteBorrowing(borrowingID) {
  fetch(`/borrowings/${borrowingID}`, { method: 'DELETE' }) // Send a DELETE request to the server
    .then(response => {
      if (response.ok) fetchBorrowings(); // Refresh the borrowings list after successful deletion
    });
}

// CITATION:
// This section for fetching and displaying fines, and the logic for adding, updating, and deleting fines is adapted from the CS 340 starter app's code:
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/tree/main/Step%208%20-%20Dynamically%20Updating%20Data 
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/README.md 
// Node.js concepts and MySQL integration were adapted by W3Schools tutorials:
// https://www.w3schools.com/nodejs/nodejs_intro.asp
// https://www.w3schools.com/nodejs/nodejs_mysql.asp
// Library management system functionality was adapted by GeeksforGeeks:
// https://www.geeksforgeeks.org/library-management-system/
/* Fetch and display the list of fines from the server */
function fetchFines() {
  makeMembers('fine_member_id') // Populate the member dropdown with available members
  makeBorrowings('borrowing_id') // Populate the borrowing dropdown with available borrowings
  fetch('/fines') // Send a GET request to the '/fines' endpoint
    .then(response => response.json())
    .then(fines => {
      const tbody = document.getElementById('finesTable').querySelector('tbody');
      tbody.innerHTML = '';
      // Loop through the list of fines and create a row for each fine record
      fines.forEach(fine => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${fine.fineID}</td>
          <td>${fine.borrowingID}</td>
          <td>${fine.memberID}</td>
          <td>${fine.amount}</td>
          <td>${fine.paid_status ? 'Paid' : 'Unpaid'}</td>
          <td>
            <button onclick="editFine(${fine.fineID})">Edit</button>
            <button onclick="deleteFine(${fine.fineID})">Delete</button>
          </td>
        `; // Populate the row with fine details and buttons for editing and deleting
        tbody.appendChild(row);
      });
    });
}
/* Handle adding or updating a fine record */
function addFine(event) {
  event.preventDefault(); // Prevent the form from submitting normally
  const fineID = document.getElementById('fineID').value; // Get the fine ID from the hidden input field 
  // Collect the fine data from the form inputs
  const fineData = {
    borrowingID: document.getElementById('borrowing_id').value,
    memberID: document.getElementById('fine_member_id').value,
    amount: document.getElementById('fine_amount').value,
    paid_status: document.getElementById('paid_status').checked // Boolean for paid status
  };
  // If there's a fine ID, update the existing fine record (PUT request)
  if (fineID) {
    fetch(`/fines/${fineID}`, {
      method: 'PUT', // Use the PUT method for updating
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fineData),
    }).then(response => {
      if (response.ok) {
        fetchFines(); // Refresh the fines list after the update
        document.getElementById('addFineForm').reset();
        document.getElementById('fineID').value = '';
        const addButton = document.querySelector('#addFineForm button[type="submit"]');
        if (addButton) {
          addButton.textContent = 'Add';
        }
      }
    });
  } else {
    // If no fine ID, add a new fine record (POST request)
    fetch('/fines', {
      method: 'POST', // Use the POST method for creating a new record
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fineData),
    }).then(response => {
      if (response.ok) {
        fetchFines(); // Refresh the fines list after adding the new record
        document.getElementById('addFineForm').reset(); // Reset the form fields
      }
    });
  }
}
/* Function to populate the form fields with existing fine data for editing */
function editFine(fineID) {
  makeMembers('fine_member_id') // Populate the member dropdown with available members
  makeBorrowings('borrowing_id') // Populate the borrowing dropdown with available borrowings
  fetch(`/fines/${fineID}`) // Send a GET request to fetch the fine details by ID
    .then(response => response.json())
    .then(fine => {
      document.getElementById('fineID').value = fine.fineID; // Populate the form fields with the fine's existing data
      document.getElementById('borrowing_id').value = fine.borrowingID;
      document.getElementById('fine_member_id').value = fine.memberID;
      document.getElementById('fine_amount').value = fine.amount;
      document.getElementById('paid_status').checked = fine.paid_status; // Set the checkbox for paid status
      const addButton = document.querySelector('#addFineForm button[type="submit"]');
      if (addButton) {
        addButton.textContent = 'Update';
      }
    });
}
/* Function to delete a fine record by its ID */
function deleteFine(fineID) {
  fetch(`/fines/${fineID}`, { method: 'DELETE' }) // Send a DELETE request to the server
    .then(response => {
      if (response.ok) fetchFines(); // Refresh the fines list after successful deletion
    });
}


// CITATION:
// This section for fetching and displaying staff members, and the logic for adding, updating, and deleting staff members is adapted from the CS 340 starter app's code:
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/tree/main/Step%208%20-%20Dynamically%20Updating%20Data 
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/README.md 
// Node.js concepts and MySQL integration were adapted by W3Schools tutorials:
// https://www.w3schools.com/nodejs/nodejs_intro.asp
// https://www.w3schools.com/nodejs/nodejs_mysql.asp
// Library management system functionality was adapted by GeeksforGeeks:
// https://www.geeksforgeeks.org/library-management-system/
/* Fetch and display the list of staff members from the server */
function fetchStaff() {
  fetch('/staff') // Send a GET request to the '/staff' endpoint
    .then(response => response.json())
    .then(staff => {
      const tbody = document.getElementById('staffTable').querySelector('tbody');
      tbody.innerHTML = '';
      // Loop through the list of staff members and create a row for each member
      staff.forEach(member => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${member.staffID}</td>
          <td>${member.name}</td>
          <td>${member.position}</td>
          <td>${member.email}</td>
          <td>${formatDate(member.hire_date)}</td>
          <td>
            <button onclick="editStaff(${member.staffID})">Edit</button>
            <button onclick="deleteStaff(${member.staffID})">Delete</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    });
}
/* Handle adding or updating a staff member */
function addStaff(event) {
  event.preventDefault();
  const staffID = document.getElementById('staffID').value; // Get the staff ID from the hidden input field
  const staffData = {
    name: document.getElementById('staff_name').value, // Collect the staff data from the form inputs
    position: document.getElementById('staff_position').value,
    email: document.getElementById('staff_email').value,
    hire_date: document.getElementById('hire_date').value
  };
  // If there's a staff ID, update the existing staff member (PUT request)
  if (staffID) {
    fetch(`/staff/${staffID}`, {
      method: 'PUT', // Use the PUT method for updating
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(staffData),
    }).then(response => {
      if (response.ok) {
        fetchStaff(); // Refresh the staff list after the update
        document.getElementById('addStaffForm').reset();
        document.getElementById('staffID').value = '';
        const addButton = document.querySelector('#addStaffForm button[type="submit"]');
        if (addButton) {
          addButton.textContent = 'Add';
        }
      }
    });
  } else {
    // If no staff ID, add a new staff member (POST request)
    fetch('/staff', {
      method: 'POST', // Use the POST method for creating a new staff member
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(staffData),
    }).then(response => {
      if (response.ok) {
        fetchStaff(); // Refresh the staff list after adding the new member
        document.getElementById('addStaffForm').reset();
      }
    });
  }
}
/* Function to populate the form fields with existing staff data for editing */
function editStaff(staffID) {
  fetch(`/staff/${staffID}`) // Send a GET request to fetch the staff details by ID
    .then(response => response.json())
    .then(staff => {
      document.getElementById('staffID').value = staff.staffID; // Populate the form fields with the staff member's existing data
      document.getElementById('staff_name').value = staff.name;
      document.getElementById('staff_position').value = staff.position;
      document.getElementById('staff_email').value = staff.email;
      document.getElementById('hire_date').value = formatDate(staff.hire_date);
      const addButton = document.querySelector('#addStaffForm button[type="submit"]');
      if (addButton) {
        addButton.textContent = 'Update';
      }
    });
}
/* Function to delete a staff member by their ID */
function deleteStaff(staffID) {
  fetch(`/staff/${staffID}`, { method: 'DELETE' }) // Send a DELETE request to the server for the specified staff ID
    .then(response => {
      if (response.ok) fetchStaff(); 
    });
}

// CITATION:
// This section for filtering books, members, borrowings, staff, and fines is adapted Node.js concepts that were adapted by W3Schools tutorials:
// https://www.w3schools.com/nodejs/nodejs_intro.asp
// Library management system filterering was also adapted by GeeksforGeeks:
// https://www.geeksforgeeks.org/library-management-system/

/* Function to filter books based on a search query */
function filterBooks() {
  const query = document.getElementById('searchBooks').value.toLowerCase(); // Get the search query and convert it to lowercase
  const rows = document.querySelectorAll('#booksTable tbody tr'); // Get all rows in the books table
   // Loop through each row and check if the title includes the search query
  rows.forEach(row => {
    const title = row.cells[1].textContent.toLowerCase(); // Get the book title
    row.style.display = title.includes(query) ? '' : 'none'; // Show or hide the row based on the query match
  });
}
/* Function to filter members based on a search query */
function filterMembers() {
  const query = document.getElementById('searchMembers').value.toLowerCase(); 
  const rows = document.querySelectorAll('#membersTable tbody tr');
  // Loop through each row and check if the name includes the search query
  rows.forEach(row => {
    const name = row.cells[1].textContent.toLowerCase(); // Get the member name
    row.style.display = name.includes(query) ? '' : 'none'; // Show or hide the row based on the query match
  });
}
/* Function to filter borrowings based on a search query */
function filterBorrowings() {
  const query = document.getElementById('searchBorrowings').value.toLowerCase();
  const rows = document.querySelectorAll('#borrowingsTable tbody tr');
  // Loop through each row and check if the member name includes the search query
  rows.forEach(row => {
    const memberName = row.cells[1].textContent.toLowerCase(); 
    row.style.display = memberName.includes(query) ? '' : 'none';
  });
}
/* Function to filter staff members based on a search query */
function filterStaff() {
  const query = document.getElementById('searchStaff').value.toLowerCase();
  const rows = document.querySelectorAll('#staffTable tbody tr');
  // Loop through each row and check if the name includes the search query
  rows.forEach(row => {
    const name = row.cells[1].textContent.toLowerCase();
    row.style.display = name.includes(query) ? '' : 'none';
  });
}
/* Function to filter fines based on a search query */
function filterFines() {
  const query = document.getElementById('searchFines').value.toLowerCase();
  const rows = document.querySelectorAll('#finesTable tbody tr');
  // Loop through each row and check if the member name includes the search query
  rows.forEach(row => {
    const memberName = row.cells[2].textContent.toLowerCase(); 
    row.style.display = memberName.includes(query) ? '' : 'none';
  });
}

// CITATION:
// This section for populating dropdowns with book IDs, member IDs, borrowing IDs, and staff IDs is adapted from the CS 340 starter app's code:
// https://github.com/osu-cs340-ecampus/nodejs-starter-app/blob/main/Step%208%20-%20Dynamically%20Updating%20Data/README.md
// Library management system dropdown was adapted by GeeksforGeeks:
// https://www.geeksforgeeks.org/library-management-system/

/* Populate a dropdown with book IDs */
function makeBooks(id){
  let x=0; // Counter for tracking the number of books
  fetch('/books') // Send a GET request to the '/books' endpoint
    .then(response => response.json())
    .then(data => {
      const dropdown = document.getElementById(id); // Get the dropdown element by ID
      dropdown.innerHTML=""; // Clear any existing options
      // Loop through the books and create an option for each book
      data.forEach(d => {
        x++;
        const option = document.createElement("option");
        option.value = d.bookID;
        option.textContent = d.bookID;
        dropdown.appendChild(option);
      });
    })
    .catch(error => console.error('Error fetching books:', error)); // Log any errors
}
/* Populate a dropdown with member IDs */
function makeMembers(id) {
  fetch('/members') // Send a GET request to the '/members' endpoint
    .then(response => response.json())
    .then(data => {
      const dropdown = document.getElementById(id);
      dropdown.innerHTML="";
      data.forEach(d => {
        const option = document.createElement("option");
        option.value = d.memberID;
        option.textContent = d.memberID;
        dropdown.appendChild(option);
      });
    })
    .catch(error => console.error('Error fetching books:', error));
}
/* Populate a dropdown with borrowing IDs */
function makeBorrowings(id) {
  fetch('/borrowings') // Send a GET request to the '/borrowings' endpoint
    .then(response => response.json())
    .then(data => {
      const dropdown = document.getElementById(id);
      dropdown.innerHTML="";
      data.forEach(d => {
        const option = document.createElement("option");
        option.value = d.borrowingID;
        option.textContent = d.borrowingID;
        dropdown.appendChild(option);
      });
    })
    .catch(error => console.error('Error fetching books:', error));
}
/* Populate a dropdown with staff IDs */
function makeStaff(id) {
  fetch('/staff') // Send a GET request to the '/staff' endpoint
    .then(response => response.json())
    .then(data => {
      const dropdown = document.getElementById(id);
      // dropdown.innerHTML="";
      data.forEach(d => {
        const option = document.createElement("option");
        option.value = d.staffID;
        option.textContent = d.staffID;
        dropdown.appendChild(option);
      });
    })
    .catch(error => console.error('Error fetching books:', error));
}

/* Function to format the date */
function formatDate(dateString) {
  if (!dateString) return '';  // Return an empty string if no date is provided

  const date = new Date(dateString);  // Return an empty string if no date is provided
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is two digits
  const day = String(date.getDate()).padStart(2, '0'); // Day is two digits

  return `${year}-${month}-${day}`;  // Return the formatted date
}







  
  