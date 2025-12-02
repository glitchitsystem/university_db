# Quick Start Guide

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup and Populate Database
```bash
# Create database tables
npm run setup

# Generate 100+ sample records per table
npm run generate-data
```

### 3. Use in Your Code
```javascript
import {
  studentCrud,
  instructorCrud,
  courseCrud,
  courseRegistrationCrud,
} from './src/crud.js';

// Find a student
const student = await studentCrud.findById(1);
console.log(student);

// Create a new student
const newStudent = await studentCrud.create({
  firstName: 'Jane',
  lastName: 'Smith',
  email: 'jane.smith@university.edu',
  studentId: 'STU000151',
  major: 'Engineering',
  enrollmentDate: new Date(),
});

// Update a student
await studentCrud.update(1, { major: 'Physics' });

// Delete a student
await studentCrud.delete(1);
```

## Database Tables

| Table | Records | Purpose |
|-------|---------|---------|
| Instructors | 120 | Faculty information |
| Students | 150 | Student profiles |
| Courses | 120 | Course catalog |
| CourseSections | 1,440 | Scheduled course instances |
| CourseRegistrations | 450+ | Student enrollments |
| Books | 120 | Textbook inventory |
| CourseBooks | 450+ | Course materials |
| StudentSchedules | 450+ | Student course schedules |

## Common Tasks

### Get Student Transcript
```javascript
import { getStudentTranscript } from './src/crud.js';

const transcript = await getStudentTranscript(studentId);
transcript.forEach(entry => {
  console.log(`${entry.courseCode}: ${entry.grade}`);
});
```

### Get Instructor Schedule
```javascript
import { getInstructorSchedule } from './src/crud.js';

const schedule = await getInstructorSchedule(instructorId);
schedule.forEach(section => {
  console.log(`${section.courseCode} ${section.semester} ${section.year}`);
});
```

### Get Course Materials
```javascript
import { getCourseBooksRequired } from './src/crud.js';

const books = await getCourseBooksRequired(courseId);
books.forEach(book => {
  console.log(`${book.title} - $${book.price}`);
});
```

### Search Students
```javascript
// By major
const engineeringStudents = await studentCrud.findByMajor('Engineering');

// By email
const student = await studentCrud.findByEmail('student@university.edu');

// By student ID
const student = await studentCrud.findByStudentId('STU000001');

// All (paginated)
const { rows, count } = await studentCrud.findAll(50, 0);
```

### Search Courses
```javascript
// By department
const csCourses = await courseCrud.findByDepartment('Computer Science');

// By course code
const course = await courseCrud.findByCourseCode('CS1050');

// By credits
const threeCreditCourses = await courseCrud.findByCredits(3);
```

### Manage Registrations
```javascript
// Register student
const registration = await courseRegistrationCrud.create({
  studentId: 1,
  sectionId: 5,
  registrationDate: new Date(),
  status: 'enrolled'
});

// Get student's registrations
const regs = await courseRegistrationCrud.findByStudentId(1);

// Check status
const enrolled = await courseRegistrationCrud.findByStatus('enrolled');
const waitlisted = await courseRegistrationCrud.findByStatus('waitlisted');

// Update grade
await courseRegistrationCrud.update(registrationId, { grade: 'A', status: 'enrolled' });
```

## Reset Database

To start fresh with a clean database:
```bash
npm run reset
```

This will delete the existing database and create new tables.

### Sample Data

Run the data generation script after setup:
```bash
npm run generate-data
```

This creates **deterministic, reproducible** data using Faker with a fixed seed:
- Proper names and email addresses
- Valid dates and time ranges
- Realistic course codes and schedules
- Varied enrollment statuses
- Multiple semesters of data
- Same data every time you run it (for consistency)

**Customize the seed** in `src/config.js` to generate different datasets:
```javascript
export const config = {
  SEED: 12345,  // Change to any number for different data
};
```

## Need Help?

See the full README.md for comprehensive documentation.
