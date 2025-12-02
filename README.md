# University Class Registration Database

A comprehensive SQLite database system for managing university class registration, complete with course management, student enrollment, instructor assignment, and course materials tracking.

## Features

- **Students Management**: Track student information, enrollment dates, and major
- **Instructors Management**: Manage instructor profiles and department assignments
- **Courses Management**: Maintain course catalog with credits and prerequisites
- **Course Sections**: Create and manage course sections with scheduling details
- **Course Registration**: Handle student registration with status tracking (enrolled, waitlisted, dropped)
- **Books Management**: Maintain textbook inventory and assignments
- **Student Schedules**: Track student course schedules by semester
- **CRUD Operations**: Full Create, Read, Update, Delete operations for all entities
- **Sample Data**: 100+ realistic data entries per table using Faker

## Database Schema

### Tables

#### Instructors
Stores instructor information and department assignments.
- `id` (INTEGER, PRIMARY KEY)
- `firstName` (STRING)
- `lastName` (STRING)
- `email` (STRING, UNIQUE)
- `phone` (STRING)
- `department` (STRING)
- `officeLocation` (STRING)
- `hireDate` (DATE)

#### Students
Stores student information and enrollment details.
- `id` (INTEGER, PRIMARY KEY)
- `firstName` (STRING)
- `lastName` (STRING)
- `email` (STRING, UNIQUE)
- `studentId` (STRING, UNIQUE)
- `phone` (STRING)
- `dateOfBirth` (DATE)
- `address` (STRING)
- `major` (STRING)
- `enrollmentDate` (DATE)

#### Courses
Stores course information and prerequisites.
- `id` (INTEGER, PRIMARY KEY)
- `courseCode` (STRING, UNIQUE)
- `name` (STRING)
- `description` (TEXT)
- `credits` (INTEGER)
- `department` (STRING)
- `prerequisites` (TEXT)

#### CourseSection
Stores individual course sections with scheduling.
- `id` (INTEGER, PRIMARY KEY)
- `courseId` (INTEGER, FOREIGN KEY)
- `instructorId` (INTEGER, FOREIGN KEY)
- `sectionNumber` (STRING)
- `semester` (STRING: 'Fall', 'Spring', 'Summer')
- `year` (INTEGER)
- `capacity` (INTEGER)
- `enrolledCount` (INTEGER)
- `meetingDays` (STRING: e.g., 'MWF', 'TTh')
- `startTime` (TIME)
- `endTime` (TIME)
- `location` (STRING)

#### CourseRegistration
Stores student registration records.
- `id` (INTEGER, PRIMARY KEY)
- `studentId` (INTEGER, FOREIGN KEY)
- `sectionId` (INTEGER, FOREIGN KEY)
- `registrationDate` (DATE)
- `status` (ENUM: 'enrolled', 'waitlisted', 'dropped')
- `grade` (STRING)

#### Books
Stores textbook information.
- `id` (INTEGER, PRIMARY KEY)
- `isbn` (STRING, UNIQUE)
- `title` (STRING)
- `author` (STRING)
- `publisher` (STRING)
- `edition` (STRING)
- `price` (DECIMAL)
- `publicationYear` (INTEGER)

#### CourseBook
Many-to-many relationship between courses and books.
- `id` (INTEGER, PRIMARY KEY)
- `courseId` (INTEGER, FOREIGN KEY)
- `bookId` (INTEGER, FOREIGN KEY)
- `isRequired` (BOOLEAN)

#### StudentSchedule
Tracks student's registered courses by semester.
- `id` (INTEGER, PRIMARY KEY)
- `studentId` (INTEGER, FOREIGN KEY)
- `registrationId` (INTEGER, FOREIGN KEY)
- `semester` (STRING)
- `year` (INTEGER)

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository** or navigate to the project directory:
   ```bash
   cd university_db
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up the database** (creates tables):
   ```bash
   npm run setup
   ```

4. **Generate sample data** (creates 100+ rows per table):
   ```bash
   npm run generate-data
   ```

## Usage

### Scripts

#### Setup Database
Creates all necessary tables:
```bash
npm run setup
```

#### Generate Sample Data
Populates tables with 100+ realistic records per table:
```bash
npm run generate-data
```

#### Reset Database
Removes and recreates the database from scratch:
```bash
npm run reset
```

### Programmatic Usage

Import and use CRUD operations in your code:

```javascript
import {
  studentCrud,
  instructorCrud,
  courseCrud,
  courseRegistrationCrud,
  getStudentTranscript,
  getCourseBooksRequired,
  getInstructorSchedule,
} from './src/crud.js';

// Create a new student
const newStudent = await studentCrud.create({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@university.edu',
  studentId: 'STU000001',
  major: 'Computer Science',
  enrollmentDate: new Date(),
});

// Find student by ID
const student = await studentCrud.findById(1);

// Update student
await studentCrud.update(1, { major: 'Engineering' });

// Get all students (with pagination)
const { rows, count } = await studentCrud.findAll(50, 0);

// Get student's transcript
const transcript = await getStudentTranscript(1);

// Find courses by department
const csourses = await courseCrud.findByDepartment('Computer Science');

// Register student in a course
const registration = await courseRegistrationCrud.create({
  studentId: 1,
  sectionId: 5,
  registrationDate: new Date(),
  status: 'enrolled',
});

// Get instructor's schedule
const schedule = await getInstructorSchedule(1);

// Get required books for a course
const books = await getCourseBooksRequired(2);
```

## CRUD Operations

### Available CRUD Objects

- `studentCrud`
- `instructorCrud`
- `courseCrud`
- `courseSectionCrud`
- `courseRegistrationCrud`
- `bookCrud`
- `courseBookCrud`
- `studentScheduleCrud`

### Common Methods

All CRUD objects support these operations:

#### Create
```javascript
const newRecord = await entityCrud.create(data);
```

#### Read
```javascript
// Find by ID
const record = await entityCrud.findById(1);

// Find all with pagination
const { rows, count } = await entityCrud.findAll(limit, offset);
```

#### Update
```javascript
const updated = await entityCrud.update(id, updatedData);
```

#### Delete
```javascript
await entityCrud.delete(id);
```

## Example Queries

### Student Queries
```javascript
// Find all students by major
const students = await studentCrud.findByMajor('Computer Science');

// Find student by email
const student = await studentCrud.findByEmail('jane@university.edu');

// Get student's transcript
const transcript = await getStudentTranscript(studentId);
```

### Course Queries
```javascript
// Find all courses in department
const courses = await courseCrud.findByDepartment('Engineering');

// Find course by course code
const course = await courseCrud.findByCourseCode('CS1050');

// Get courses worth 3 credits
const threeCreditCourses = await courseCrud.findByCredits(3);
```

### Registration Queries
```javascript
// Find all enrolled students
const enrolled = await courseRegistrationCrud.findByStatus('enrolled');

// Find student's registrations
const studentRegs = await courseRegistrationCrud.findByStudentId(1);

// Find section enrollment
const sectionEnrollment = await courseRegistrationCrud.findBySectionId(5);
```

### Schedule Queries
```javascript
// Get all sections for a semester
const sections = await courseSectionCrud.findBySemesterAndYear('Fall', 2024);

// Get instructor's teaching schedule
const schedule = await getInstructorSchedule(instructorId);

// Get student's schedule for semester
const studentSchedule = await studentScheduleCrud.findBySemesterAndYear('Spring', 2025);
```

## Data Generation

The `generate-data.js` script generates deterministic, reproducible data:

- **120 Instructors** across 10 departments
- **150 Students** with various majors
- **120 Courses** (12 courses per department)
- **120 Books** with realistic details
- **1,440 Course Sections** (12 sections per course)
- **450+ Course Registrations** (3-4 per student on average)
- **450+ Course-Book Relationships**
- **450+ Student Schedules**

### Deterministic Data with Seeds

All data generation uses Faker with a fixed seed for **deterministic results**. This means:
- Running the data generation script multiple times produces identical data
- Perfect for testing, demos, and development
- Customize the seed in `src/config.js` to generate different datasets

```javascript
// src/config.js
export const config = {
  SEED: 12345,  // Change this value for different deterministic datasets
  // ...
};
```

Change the `SEED` value to generate a different but still reproducible dataset.

## Project Structure

```
university_db/
├── src/
│   ├── database.js           # Database configuration
│   ├── models.js             # Sequelize models definition
│   ├── crud.js               # CRUD operations
│   ├── db-setup.js           # Database setup script
│   ├── db-reset.js           # Database reset script
│   └── generate-data.js      # Sample data generation
├── package.json              # Project dependencies
├── README.md                 # This file
└── university.db             # SQLite database file (generated)
```

## Technologies

- **Sequelize**: ORM for database management
- **SQLite3**: Lightweight SQL database
- **Faker**: Generates realistic sample data
- **Node.js**: JavaScript runtime

## License

ISC

## Contributing

Feel free to fork and submit pull requests for any improvements.

## Support

For issues or questions, please open an issue in the repository.
