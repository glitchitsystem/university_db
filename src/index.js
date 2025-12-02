import sequelize from './database.js';
import { setupAssociations } from './models.js';
import {
  studentCrud,
  instructorCrud,
  courseCrud,
  courseRegistrationCrud,
  getStudentTranscript,
  getInstructorSchedule,
  getCourseBooksRequired,
} from './crud.js';

async function main() {
  try {
    setupAssociations();
    
    console.log('🎓 University Database Example\n');

    // Example 1: Get a student
    console.log('--- Example 1: Get a Student ---');
    const student = await studentCrud.findById(1);
    console.log(`Student: ${student.firstName} ${student.lastName} (${student.studentId})`);
    console.log(`Email: ${student.email}`);
    console.log(`Major: ${student.major}\n`);

    // Example 2: Get all instructors (first 5)
    console.log('--- Example 2: Get Instructors ---');
    const { rows: instructors } = await instructorCrud.findAll(5, 0);
    instructors.forEach((instructor) => {
      console.log(`${instructor.firstName} ${instructor.lastName} - ${instructor.department}`);
    });
    console.log();

    // Example 3: Get courses in a department
    console.log('--- Example 3: Courses by Department ---');
    const csCourses = await courseCrud.findByDepartment('Computer Science');
    console.log(`Found ${csCourses.length} Computer Science courses`);
    csCourses.slice(0, 3).forEach((course) => {
      console.log(`  ${course.courseCode}: ${course.name} (${course.credits} credits)`);
    });
    console.log();

    // Example 4: Get student's transcript
    console.log('--- Example 4: Student Transcript ---');
    const transcript = await getStudentTranscript(1);
    console.log(`Transcript for Student ID 1:`);
    transcript.slice(0, 3).forEach((entry) => {
      console.log(`  ${entry.courseCode}: ${entry.courseName} - Grade: ${entry.grade}`);
    });
    console.log();

    // Example 5: Get instructor's schedule
    console.log('--- Example 5: Instructor Schedule ---');
    const schedule = await getInstructorSchedule(1);
    console.log(`Teaching Schedule for Instructor ID 1:`);
    schedule.slice(0, 2).forEach((section) => {
      console.log(`  ${section.courseCode} Section ${section.sectionNumber}`);
      console.log(`    Time: ${section.meetingDays} ${section.startTime}-${section.endTime}`);
      console.log(`    Room: ${section.location}`);
    });
    console.log();

    // Example 6: Get course with required books
    console.log('--- Example 6: Course Materials ---');
    const books = await getCourseBooksRequired(1);
    console.log(`Required books for Course ID 1:`);
    books.slice(0, 2).forEach((book) => {
      console.log(`  ${book.title} by ${book.author}`);
      console.log(`    ISBN: ${book.isbn} - $${book.price}`);
    });
    console.log();

    // Example 7: Get all students
    console.log('--- Example 7: Database Statistics ---');
    const allStudents = await studentCrud.findAll(1000, 0);
    const allInstructors = await instructorCrud.findAll(1000, 0);
    const allCourses = await courseCrud.findAll(1000, 0);
    
    console.log(`Total Students: ${allStudents.count}`);
    console.log(`Total Instructors: ${allInstructors.count}`);
    console.log(`Total Courses: ${allCourses.count}`);

    console.log('\n✅ Examples completed!');
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await sequelize.close();
  }
}

main();
