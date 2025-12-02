import sequelize from './database.js';
import { setupAssociations } from './models.js';
import {
  studentCrud,
  instructorCrud,
  courseCrud,
  courseSectionCrud,
  courseRegistrationCrud,
  bookCrud,
  courseBookCrud,
  studentScheduleCrud,
  getStudentTranscript,
  getInstructorSchedule,
  getCourseBooksRequired,
} from './crud.js';

/**
 * Example test cases for the University Database CRUD operations
 * Run with: node src/examples.js
 */

async function testStudentOperations() {
  console.log('\n=== Testing Student Operations ===');
  
  try {
    // Create
    console.log('Creating new student...');
    const student = await studentCrud.create({
      firstName: 'Test',
      lastName: 'Student',
      email: `test.student.${Date.now()}@university.edu`,
      studentId: `TST${Date.now()}`,
      major: 'Computer Science',
      enrollmentDate: new Date(),
    });
    console.log(`✓ Created student: ${student.id}`);

    // Read
    const fetched = await studentCrud.findById(student.id);
    console.log(`✓ Found student: ${fetched.firstName} ${fetched.lastName}`);

    // Update
    await studentCrud.update(student.id, { major: 'Engineering' });
    console.log(`✓ Updated student major to Engineering`);

    // Delete
    await studentCrud.delete(student.id);
    console.log(`✓ Deleted student`);
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
}

async function testInstructorOperations() {
  console.log('\n=== Testing Instructor Operations ===');
  
  try {
    // Create
    console.log('Creating new instructor...');
    const instructor = await instructorCrud.create({
      firstName: 'Dr.',
      lastName: 'Test',
      email: `dr.test.${Date.now()}@university.edu`,
      phone: '123-456-7890',
      department: 'Computer Science',
      officeLocation: 'Building A, Room 101',
      hireDate: new Date(),
    });
    console.log(`✓ Created instructor: ${instructor.id}`);

    // Search by department
    const deptInstructors = await instructorCrud.findByDepartment('Computer Science');
    console.log(`✓ Found ${deptInstructors.length} instructors in CS department`);

    // Delete
    await instructorCrud.delete(instructor.id);
    console.log(`✓ Deleted instructor`);
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
}

async function testCourseOperations() {
  console.log('\n=== Testing Course Operations ===');
  
  try {
    // Create
    console.log('Creating new course...');
    const course = await courseCrud.create({
      courseCode: `TEST${Date.now().toString().slice(-4)}`,
      name: 'Test Course',
      description: 'A test course',
      credits: 3,
      department: 'Computer Science',
    });
    console.log(`✓ Created course: ${course.courseCode}`);

    // Find by department
    const csCourses = await courseCrud.findByDepartment('Computer Science');
    console.log(`✓ Found ${csCourses.length} CS courses`);

    // Delete
    await courseCrud.delete(course.id);
    console.log(`✓ Deleted course`);
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
}

async function testRegistrationOperations() {
  console.log('\n=== Testing Registration Operations ===');
  
  try {
    // Get existing data
    const { rows: students } = await studentCrud.findAll(1, 0);
    const { rows: sections } = await courseSectionCrud.findAll(1, 0);
    
    if (students.length === 0 || sections.length === 0) {
      console.log('✗ No students or sections in database');
      return;
    }

    const studentId = students[0].id;
    const sectionId = sections[0].id;

    // Create
    console.log('Creating course registration...');
    const registration = await courseRegistrationCrud.create({
      studentId,
      sectionId,
      registrationDate: new Date(),
      status: 'enrolled',
    });
    console.log(`✓ Created registration: ${registration.id}`);

    // Find registrations by student
    const regs = await courseRegistrationCrud.findByStudentId(studentId);
    console.log(`✓ Found ${regs.length} registrations for student`);

    // Update grade
    await courseRegistrationCrud.update(registration.id, { grade: 'A' });
    console.log(`✓ Updated registration grade`);

    // Delete
    await courseRegistrationCrud.delete(registration.id);
    console.log(`✓ Deleted registration`);
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
}

async function testBookOperations() {
  console.log('\n=== Testing Book Operations ===');
  
  try {
    // Create
    console.log('Creating new book...');
    const book = await bookCrud.create({
      isbn: Math.random().toString().slice(2, 15),
      title: 'Test Book',
      author: 'Test Author',
      publisher: 'Test Publisher',
      edition: '1st',
      price: 49.99,
      publicationYear: 2024,
    });
    console.log(`✓ Created book: ${book.id}`);

    // Find by title
    const found = await bookCrud.findByTitle('Test');
    console.log(`✓ Found ${found.length} books matching 'Test'`);

    // Delete
    await bookCrud.delete(book.id);
    console.log(`✓ Deleted book`);
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
}

async function testHelperFunctions() {
  console.log('\n=== Testing Helper Functions ===');
  
  try {
    // Get student transcript
    const transcript = await getStudentTranscript(1);
    console.log(`✓ Got transcript for student 1: ${transcript.length} entries`);

    // Get instructor schedule
    const schedule = await getInstructorSchedule(1);
    console.log(`✓ Got schedule for instructor 1: ${schedule.length} sections`);

    // Get course books
    const books = await getCourseBooksRequired(1);
    console.log(`✓ Got ${books.length} required books for course 1`);
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
}

async function testPagination() {
  console.log('\n=== Testing Pagination ===');
  
  try {
    const page1 = await studentCrud.findAll(10, 0);
    console.log(`✓ Page 1: ${page1.rows.length} students (total: ${page1.count})`);

    const page2 = await studentCrud.findAll(10, 10);
    console.log(`✓ Page 2: ${page2.rows.length} students`);

    const allInstructors = await instructorCrud.findAll(1000, 0);
    console.log(`✓ Total instructors: ${allInstructors.count}`);
  } catch (error) {
    console.error('✗ Error:', error.message);
  }
}

async function runAllTests() {
  try {
    setupAssociations();
    
    console.log('🧪 Running University Database Examples\n');
    
    await testStudentOperations();
    await testInstructorOperations();
    await testCourseOperations();
    await testRegistrationOperations();
    await testBookOperations();
    await testHelperFunctions();
    await testPagination();
    
    console.log('\n✅ All examples completed!\n');
  } catch (error) {
    console.error('Fatal error:', error);
  } finally {
    await sequelize.close();
  }
}

runAllTests();
