-- Team members: Noshin Raisa, Natalia Zaitseva, Jacob Alicea 
-- Team number: 112 
-- Project Title: Library Book Borrowing System

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

--
-- Table structure for table `Books`
--

CREATE TABLE `Books` (
  `bookID` int(11) NOT NULL,
  `title` varchar(300) NOT NULL,
  `author` varchar(300) NOT NULL,
  `publication_year` int(11) NOT NULL CHECK (`publication_year` > 0),
  `genre` varchar(100) NOT NULL,
  `isbn` varchar(13) NOT NULL,
  `copy_available` int(11) NOT NULL CHECK (`copy_available` >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--

--

INSERT INTO `Books` (`bookID`, `title`, `author`, `publication_year`, `genre`, `isbn`, `copy_available`) VALUES
(27, 'Great Gatsbys', 'Fritz', 1999, 'Fiction', '1234567891231', 15),
(31, 'The Adventures of Huckleberry Finn', 'Mark Twain', 1884, 'Fiction', '1234567291231', 23),
(34, 'Mr. Jingy\'s \" It\'s Been a Hard Day\'s Night\" Part 2', 'Toad', 1904, 'Autobiography', '1234567890123', 43),
(63, 'Alice\'s Adventures in Wonderland', 'Lewis Carroll', 1992, 'Fiction', '1234567890120', 12),
(68, 'Jujutsu Kaisen', 'Akatumi', 2000, 'Fiction', '0000011111129', 38);

-- --------------------------------------------------------

--
-- Table structure for table `Borrowings`
--

CREATE TABLE `Borrowings` (
  `borrowingID` int(11) NOT NULL,
  `bookID` int(11) NOT NULL,
  `memberID` int(11) NOT NULL,
  `borrow_date` date NOT NULL,
  `due_date` date NOT NULL,
  `return_date` date DEFAULT NULL,
  `staffID` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--

--

INSERT INTO `Borrowings` (`borrowingID`, `bookID`, `memberID`, `borrow_date`, `due_date`, `return_date`, `staffID`) VALUES
(103, 31, 50, '2024-11-17', '2025-01-05', '2024-12-19', 31),
(104, 63, 65, '2024-11-25', '2024-12-26', '2024-12-16', 2),
(105, 68, 66, '2024-10-08', '2024-12-18', '2024-11-18', 25),
(106, 27, 48, '2024-11-11', '2025-01-15', '2024-12-11', 4);

-- --------------------------------------------------------

--
-- Table structure for table `diagnostic`
--

CREATE TABLE `diagnostic` (
  `id` int(11) NOT NULL,
  `text` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--

--

INSERT INTO `diagnostic` (`id`, `text`) VALUES
(1, 'MySQL is working for raisan!');

-- --------------------------------------------------------

--
-- Table structure for table `Fines`
--

CREATE TABLE `Fines` (
  `fineID` int(11) NOT NULL,
  `borrowingID` int(11) NOT NULL,
  `memberID` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL CHECK (`amount` >= 0),
  `paid_status` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--

--

INSERT INTO `Fines` (`fineID`, `borrowingID`, `memberID`, `amount`, `paid_status`) VALUES
(69, 96, 45, 12.54, 1),
(70, 102, 48, 34.32, 1),
(71, 103, 50, 100.21, 0),
(72, 104, 65, 56.00, 0),
(73, 105, 66, 234.34, 1);

-- --------------------------------------------------------

--
-- Table structure for table `Members`
--

CREATE TABLE `Members` (
  `memberID` int(11) NOT NULL,
  `name` varchar(300) NOT NULL,
  `email` varchar(300) NOT NULL,
  `phone_number` varchar(15) DEFAULT NULL,
  `address` varchar(300) DEFAULT NULL,
  `join_date` date NOT NULL DEFAULT curdate()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--

--

INSERT INTO `Members` (`memberID`, `name`, `email`, `phone_number`, `address`, `join_date`) VALUES
(48, 'Jacob Aliciea', 'jalcieia@gmail.com', '897-652-3684', '234 Farmington Ave', '2024-10-16'),
(50, 'Natasha Z', 'natashaz@gmail.com', '3423234232', '32 Oregon Street', '2024-03-18'),
(65, 'Sara Alice', 'alice@gmail.com', '123-456-7890', '43 Larson street', '2024-06-10'),
(66, 'Sunder Ali', 'sunderali@gmail.com', '123-456-7820', '543 Hartford Street', '2024-09-02');

-- --------------------------------------------------------

--
-- Table structure for table `Staff`
--

CREATE TABLE `Staff` (
  `staffID` int(11) NOT NULL,
  `name` varchar(300) NOT NULL,
  `position` varchar(100) NOT NULL,
  `email` varchar(300) NOT NULL,
  `hire_date` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--

--

INSERT INTO `Staff` (`staffID`, `name`, `position`, `email`, `hire_date`) VALUES
(2, 'Bob Williams', 'Assistant Manager', 'bol.williams@gmail.com', '2024-11-25'),
(4, 'Emily Davis', 'Library Technician', 'emily.davis@gmail.com', '2023-04-14'),
(25, 'Lumar', 'Manager', 'lumar@gmail.com', '2024-11-24'),
(31, 'Raisa Helion', 'Receptionist', 'helion@gmail.com', '2024-10-28');

--

--

--
-- Indexes for table `Books`
--
ALTER TABLE `Books`
  ADD PRIMARY KEY (`bookID`),
  ADD UNIQUE KEY `isbn` (`isbn`);

--
-- Indexes for table `Borrowings`
--
ALTER TABLE `Borrowings`
  ADD PRIMARY KEY (`borrowingID`),
  ADD KEY `bookID` (`bookID`),
  ADD KEY `memberID` (`memberID`),
  ADD KEY `staffID` (`staffID`);

--
-- Indexes for table `diagnostic`
--
ALTER TABLE `diagnostic`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `Fines`
--
ALTER TABLE `Fines`
  ADD PRIMARY KEY (`fineID`),
  ADD KEY `borrowingID` (`borrowingID`),
  ADD KEY `memberID` (`memberID`);

--
-- Indexes for table `Members`
--
ALTER TABLE `Members`
  ADD PRIMARY KEY (`memberID`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `phone_number` (`phone_number`);

--
-- Indexes for table `Staff`
--
ALTER TABLE `Staff`
  ADD PRIMARY KEY (`staffID`),
  ADD UNIQUE KEY `email` (`email`);

--

--

--
-- AUTO_INCREMENT for table `Books`
--
ALTER TABLE `Books`
  MODIFY `bookID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=69;

--
-- AUTO_INCREMENT for table `Borrowings`
--
ALTER TABLE `Borrowings`
  MODIFY `borrowingID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=107;

--
-- AUTO_INCREMENT for table `diagnostic`
--
ALTER TABLE `diagnostic`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `Fines`
--
ALTER TABLE `Fines`
  MODIFY `fineID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=74;

--
-- AUTO_INCREMENT for table `Members`
--
ALTER TABLE `Members`
  MODIFY `memberID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=67;

--
-- AUTO_INCREMENT for table `Staff`
--
ALTER TABLE `Staff`
  MODIFY `staffID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--

--

--
-- Constraints for table `Borrowings`
--
ALTER TABLE `Borrowings`
  ADD CONSTRAINT `Borrowings_ibfk_1` FOREIGN KEY (`bookID`) REFERENCES `Books` (`bookID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `Borrowings_ibfk_2` FOREIGN KEY (`memberID`) REFERENCES `Members` (`memberID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `Borrowings_ibfk_3` FOREIGN KEY (`staffID`) REFERENCES `Staff` (`staffID`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;


