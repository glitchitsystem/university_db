import { faker } from '@faker-js/faker';
import sequelize from './database.js';
import config from './config.js';
import {
  setupAssociations,
  Instructor,
  Student,
  Course,
  CourseSection,
  CourseRegistration,
  Book,
  CourseBook,
  StudentSchedule,
} from './models.js';

// Set seed for deterministic data generation
const SEED = config.SEED;
faker.seed(SEED);

const departments = ['Computer Science', 'Engineering', 'Business', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History', 'Psychology'];
const semesters = ['Fall', 'Spring', 'Summer'];
const meetingDays = ['MWF', 'TTh', 'MW', 'TTh', 'MWF', 'MW', 'WF', 'T', 'Th'];
const grades = ['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'];
const registrationStatuses = ['enrolled', 'waitlisted', 'dropped'];

// Future academic terms
const futureTerms = [
  { semester: 'Spring', year: 2026 },
  { semester: 'Summer', year: 2026 },
  { semester: 'Fall', year: 2026 },
  { semester: 'Spring', year: 2027 },
];

async function generateData() {
  try {
    setupAssociations();
    console.log(`🌱 Using seed: ${SEED} for deterministic data generation\n`);

    console.log('Generating Instructors...');
    const instructors = [];
    for (let i = 0; i < config.INSTRUCTORS_COUNT; i++) {
      instructors.push({
        firstName: faker.name.firstName(),
        lastName: faker.name.lastName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        department: departments[Math.floor(Math.random() * departments.length)],
        officeLocation: `Building ${faker.random.numeric(2)}, Room ${faker.random.numeric(3)}`,
        hireDate: faker.date.between({ from: new Date('2015-01-01'), to: new Date('2023-12-31') }),
      });
    }
    const instructorRecords = await Instructor.bulkCreate(instructors);
    console.log(`Created ${instructorRecords.length} instructors`);

    console.log('Generating Students...');
    const students = [];
    for (let i = 0; i < config.STUDENTS_COUNT; i++) {
      students.push({
        firstName: faker.name.firstName(),
        lastName: faker.name.lastName(),
        email: faker.internet.email(),
        studentId: `STU${String(i + 1).padStart(6, '0')}`,
        phone: faker.phone.number(),
        dateOfBirth: faker.date.between({ from: new Date('1995-01-01'), to: new Date('2005-12-31') }),
        address: faker.address.streetAddress(),
        major: departments[Math.floor(Math.random() * departments.length)],
        enrollmentDate: faker.date.between({ from: new Date('2020-01-01'), to: new Date('2023-12-31') }),
      });
    }
    const studentRecords = await Student.bulkCreate(students);
    console.log(`Created ${studentRecords.length} students`);

    console.log('Generating Courses...');
    const courseCodes = ['CS', 'ENG', 'BUS', 'MATH', 'PHY', 'CHEM', 'BIO', 'HIST', 'PSY'];
    const courses = [];
    let courseCounter = 1;
    for (const dept of departments) {
      for (let i = 0; i < config.COURSES_PER_DEPARTMENT; i++) {
        const prefix = courseCodes[departments.indexOf(dept)] || 'CRS';
        courses.push({
          courseCode: `${prefix}${1000 + courseCounter}`,
          name: faker.commerce.productName() + ' Course',
          description: faker.lorem.paragraph(),
          credits: [1, 2, 3, 4].sort(() => Math.random() - 0.5)[0],
          department: dept,
          prerequisites: Math.random() > 0.5 ? faker.lorem.sentence() : null,
        });
        courseCounter++;
      }
    }
    const courseRecords = await Course.bulkCreate(courses);
    console.log(`Created ${courseRecords.length} courses`);

    console.log('Generating Books...');
    const books = [];
    for (let i = 0; i < config.BOOKS_COUNT; i++) {
      books.push({
        isbn: faker.string.numeric(13),
        title: faker.lorem.words(4),
        author: `${faker.name.firstName()} ${faker.name.lastName()}`,
        publisher: faker.company.name(),
        edition: `${faker.random.numeric(1)}${Math.random() > 0.5 ? 'st' : 'nd'}`,
        price: parseFloat((Math.random() * 150 + 20).toFixed(2)),
        publicationYear: faker.date.between({ from: new Date('2010-01-01'), to: new Date('2024-12-31') }).getFullYear(),
      });
    }
    const bookRecords = await Book.bulkCreate(books);
    console.log(`Created ${bookRecords.length} books`);

    console.log('Generating Course Sections...');
    const sections = [];
    for (const course of courseRecords) {
      for (let i = 0; i < config.SECTIONS_PER_COURSE; i++) {
        const instructor = instructorRecords[Math.floor(Math.random() * instructorRecords.length)];
        const startHour = 8 + Math.floor(Math.random() * 10);
        const startMinutes = Math.random() > 0.5 ? '00' : '30';
        const term = futureTerms[Math.floor(Math.random() * futureTerms.length)];
        sections.push({
          courseId: course.id,
          instructorId: instructor.id,
          sectionNumber: String.fromCharCode(65 + (i % 5)),
          semester: term.semester,
          year: term.year,
          capacity: 20 + Math.floor(Math.random() * 50),
          enrolledCount: Math.floor(Math.random() * 45),
          meetingDays: meetingDays[Math.floor(Math.random() * meetingDays.length)],
          startTime: `${String(startHour).padStart(2, '0')}:${startMinutes}:00`,
          endTime: `${String(startHour + 1).padStart(2, '0')}:${startMinutes}:00`,
          location: `Room ${100 + Math.floor(Math.random() * 300)}`,
        });
      }
    }
    const sectionRecords = await CourseSection.bulkCreate(sections);
    console.log(`Created ${sectionRecords.length} course sections`);

    console.log('Generating Course-Book Relationships...');
    const courseBooks = [];
    for (const course of courseRecords) {
      const numBooks = config.BOOKS_PER_COURSE_MIN + Math.floor(Math.random() * (config.BOOKS_PER_COURSE_MAX - config.BOOKS_PER_COURSE_MIN + 1));
      for (let i = 0; i < numBooks; i++) {
        const book = bookRecords[Math.floor(Math.random() * bookRecords.length)];
        courseBooks.push({
          courseId: course.id,
          bookId: book.id,
          isRequired: Math.random() > 0.3,
        });
      }
    }
    const courseBookRecords = await CourseBook.bulkCreate(courseBooks);
    console.log(`Created ${courseBookRecords.length} course-book relationships`);

    console.log('Generating Course Registrations...');
    const registrations = [];
    for (const student of studentRecords) {
      const numCourses = config.REGISTRATIONS_PER_STUDENT_MIN + Math.floor(Math.random() * (config.REGISTRATIONS_PER_STUDENT_MAX - config.REGISTRATIONS_PER_STUDENT_MIN + 1));
      for (let i = 0; i < numCourses; i++) {
        const section = sectionRecords[Math.floor(Math.random() * sectionRecords.length)];
        registrations.push({
          studentId: student.id,
          sectionId: section.id,
          registrationDate: faker.date.between({ from: new Date('2025-12-01'), to: new Date('2026-01-31') }),
          status: registrationStatuses[Math.floor(Math.random() * registrationStatuses.length)],
          grade: null, // Grades will be null for future courses
        });
      }
    }
    const registrationRecords = await CourseRegistration.bulkCreate(registrations);
    console.log(`Created ${registrationRecords.length} course registrations`);

    console.log('Generating Student Schedules...');
    const schedules = [];
    for (const registration of registrationRecords) {
      const term = futureTerms[Math.floor(Math.random() * futureTerms.length)];
      schedules.push({
        studentId: registration.studentId,
        registrationId: registration.id,
        semester: term.semester,
        year: term.year,
      });
    }
    const scheduleRecords = await StudentSchedule.bulkCreate(schedules);
    console.log(`Created ${scheduleRecords.length} student schedules`);

    console.log('\n✅ Data generation completed successfully!');
    console.log(`
Summary (Seed: ${SEED}):
  - Instructors: ${instructorRecords.length}
  - Students: ${studentRecords.length}
  - Courses: ${courseRecords.length}
  - Books: ${bookRecords.length}
  - Course Sections: ${sectionRecords.length}
  - Course Registrations: ${registrationRecords.length}
  - Course-Book Relationships: ${courseBookRecords.length}
  - Student Schedules: ${scheduleRecords.length}

Note: Data is deterministic and reproducible using seed ${SEED}
    `);
  } catch (error) {
    console.error('Error generating data:', error);
    throw error;
  }
}

generateData();
