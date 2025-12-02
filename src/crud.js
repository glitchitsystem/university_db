import {
  Instructor,
  Student,
  Course,
  CourseSection,
  CourseRegistration,
  Book,
  CourseBook,
  StudentSchedule,
} from './models.js';
import { Op } from 'sequelize';

// ==================== INSTRUCTOR CRUD ====================
export const instructorCrud = {
  // Create
  async create(data) {
    try {
      return await Instructor.create(data);
    } catch (error) {
      throw new Error(`Error creating instructor: ${error.message}`);
    }
  },

  // Read
  async findById(id) {
    return await Instructor.findByPk(id, {
      include: [{ association: 'CourseSection', attributes: ['id', 'sectionNumber'] }],
    });
  },

  async findAll(limit = 100, offset = 0) {
    return await Instructor.findAndCountAll({ limit, offset });
  },

  async findByEmail(email) {
    return await Instructor.findOne({ where: { email } });
  },

  async findByDepartment(department) {
    return await Instructor.findAll({ where: { department } });
  },

  // Update
  async update(id, data) {
    try {
      const instructor = await Instructor.findByPk(id);
      if (!instructor) throw new Error('Instructor not found');
      return await instructor.update(data);
    } catch (error) {
      throw new Error(`Error updating instructor: ${error.message}`);
    }
  },

  // Delete
  async delete(id) {
    try {
      const instructor = await Instructor.findByPk(id);
      if (!instructor) throw new Error('Instructor not found');
      return await instructor.destroy();
    } catch (error) {
      throw new Error(`Error deleting instructor: ${error.message}`);
    }
  },
};

// ==================== STUDENT CRUD ====================
export const studentCrud = {
  // Create
  async create(data) {
    try {
      return await Student.create(data);
    } catch (error) {
      throw new Error(`Error creating student: ${error.message}`);
    }
  },

  // Read
  async findById(id) {
    return await Student.findByPk(id, {
      include: [
        { association: 'CourseRegistration', attributes: ['id', 'status'] },
        { association: 'StudentSchedule', attributes: ['semester', 'year'] },
      ],
    });
  },

  async findAll(limit = 100, offset = 0) {
    return await Student.findAndCountAll({ limit, offset });
  },

  async findByEmail(email) {
    return await Student.findOne({ where: { email } });
  },

  async findByStudentId(studentId) {
    return await Student.findOne({ where: { studentId } });
  },

  async findByMajor(major) {
    return await Student.findAll({ where: { major } });
  },

  // Update
  async update(id, data) {
    try {
      const student = await Student.findByPk(id);
      if (!student) throw new Error('Student not found');
      return await student.update(data);
    } catch (error) {
      throw new Error(`Error updating student: ${error.message}`);
    }
  },

  // Delete
  async delete(id) {
    try {
      const student = await Student.findByPk(id);
      if (!student) throw new Error('Student not found');
      return await student.destroy();
    } catch (error) {
      throw new Error(`Error deleting student: ${error.message}`);
    }
  },
};

// ==================== COURSE CRUD ====================
export const courseCrud = {
  // Create
  async create(data) {
    try {
      return await Course.create(data);
    } catch (error) {
      throw new Error(`Error creating course: ${error.message}`);
    }
  },

  // Read
  async findById(id) {
    return await Course.findByPk(id, {
      include: [
        { association: 'CourseSection', attributes: ['id', 'sectionNumber', 'semester'] },
        { association: 'CourseBook', include: [{ association: 'Book', attributes: ['title'] }] },
      ],
    });
  },

  async findAll(limit = 100, offset = 0) {
    return await Course.findAndCountAll({ limit, offset });
  },

  async findByCourseCode(courseCode) {
    return await Course.findOne({ where: { courseCode } });
  },

  async findByDepartment(department) {
    return await Course.findAll({ where: { department } });
  },

  async findByCredits(credits) {
    return await Course.findAll({ where: { credits } });
  },

  // Update
  async update(id, data) {
    try {
      const course = await Course.findByPk(id);
      if (!course) throw new Error('Course not found');
      return await course.update(data);
    } catch (error) {
      throw new Error(`Error updating course: ${error.message}`);
    }
  },

  // Delete
  async delete(id) {
    try {
      const course = await Course.findByPk(id);
      if (!course) throw new Error('Course not found');
      return await course.destroy();
    } catch (error) {
      throw new Error(`Error deleting course: ${error.message}`);
    }
  },
};

// ==================== COURSE SECTION CRUD ====================
export const courseSectionCrud = {
  // Create
  async create(data) {
    try {
      return await CourseSection.create(data);
    } catch (error) {
      throw new Error(`Error creating course section: ${error.message}`);
    }
  },

  // Read
  async findById(id) {
    return await CourseSection.findByPk(id, {
      include: [
        { association: 'Course', attributes: ['courseCode', 'name'] },
        { association: 'Instructor', attributes: ['firstName', 'lastName'] },
      ],
    });
  },

  async findAll(limit = 100, offset = 0) {
    return await CourseSection.findAndCountAll({ limit, offset });
  },

  async findByInstructorId(instructorId) {
    return await CourseSection.findAll({ where: { instructorId } });
  },

  async findByCourseId(courseId) {
    return await CourseSection.findAll({ where: { courseId } });
  },

  async findBySemesterAndYear(semester, year) {
    return await CourseSection.findAll({ where: { semester, year } });
  },

  async findAvailableSections() {
    return await CourseSection.findAll({
      where: sequelize.where(
        sequelize.col('enrolledCount'),
        Op.lt,
        sequelize.col('capacity')
      ),
    });
  },

  // Update
  async update(id, data) {
    try {
      const section = await CourseSection.findByPk(id);
      if (!section) throw new Error('Course section not found');
      return await section.update(data);
    } catch (error) {
      throw new Error(`Error updating course section: ${error.message}`);
    }
  },

  // Delete
  async delete(id) {
    try {
      const section = await CourseSection.findByPk(id);
      if (!section) throw new Error('Course section not found');
      return await section.destroy();
    } catch (error) {
      throw new Error(`Error deleting course section: ${error.message}`);
    }
  },
};

// ==================== COURSE REGISTRATION CRUD ====================
export const courseRegistrationCrud = {
  // Create
  async create(data) {
    try {
      return await CourseRegistration.create(data);
    } catch (error) {
      throw new Error(`Error creating registration: ${error.message}`);
    }
  },

  // Read
  async findById(id) {
    return await CourseRegistration.findByPk(id, {
      include: [
        { association: 'Student', attributes: ['firstName', 'lastName', 'studentId'] },
        { association: 'CourseSection', attributes: ['sectionNumber', 'semester', 'year'] },
      ],
    });
  },

  async findAll(limit = 100, offset = 0) {
    return await CourseRegistration.findAndCountAll({ limit, offset });
  },

  async findByStudentId(studentId) {
    return await CourseRegistration.findAll({ where: { studentId } });
  },

  async findBySectionId(sectionId) {
    return await CourseRegistration.findAll({ where: { sectionId } });
  },

  async findByStatus(status) {
    return await CourseRegistration.findAll({ where: { status } });
  },

  async findByStudentAndStatus(studentId, status) {
    return await CourseRegistration.findAll({ where: { studentId, status } });
  },

  // Update
  async update(id, data) {
    try {
      const registration = await CourseRegistration.findByPk(id);
      if (!registration) throw new Error('Registration not found');
      return await registration.update(data);
    } catch (error) {
      throw new Error(`Error updating registration: ${error.message}`);
    }
  },

  // Delete
  async delete(id) {
    try {
      const registration = await CourseRegistration.findByPk(id);
      if (!registration) throw new Error('Registration not found');
      return await registration.destroy();
    } catch (error) {
      throw new Error(`Error deleting registration: ${error.message}`);
    }
  },
};

// ==================== BOOK CRUD ====================
export const bookCrud = {
  // Create
  async create(data) {
    try {
      return await Book.create(data);
    } catch (error) {
      throw new Error(`Error creating book: ${error.message}`);
    }
  },

  // Read
  async findById(id) {
    return await Book.findByPk(id, {
      include: [{ association: 'CourseBook', attributes: ['courseId', 'isRequired'] }],
    });
  },

  async findAll(limit = 100, offset = 0) {
    return await Book.findAndCountAll({ limit, offset });
  },

  async findByISBN(isbn) {
    return await Book.findOne({ where: { isbn } });
  },

  async findByAuthor(author) {
    return await Book.findAll({ where: { author } });
  },

  async findByPublisher(publisher) {
    return await Book.findAll({ where: { publisher } });
  },

  async findByTitle(title) {
    return await Book.findAll({
      where: {
        title: {
          [Op.like]: `%${title}%`,
        },
      },
    });
  },

  // Update
  async update(id, data) {
    try {
      const book = await Book.findByPk(id);
      if (!book) throw new Error('Book not found');
      return await book.update(data);
    } catch (error) {
      throw new Error(`Error updating book: ${error.message}`);
    }
  },

  // Delete
  async delete(id) {
    try {
      const book = await Book.findByPk(id);
      if (!book) throw new Error('Book not found');
      return await book.destroy();
    } catch (error) {
      throw new Error(`Error deleting book: ${error.message}`);
    }
  },
};

// ==================== COURSE BOOK CRUD ====================
export const courseBookCrud = {
  // Create
  async create(courseId, bookId, isRequired = true) {
    try {
      return await CourseBook.create({ courseId, bookId, isRequired });
    } catch (error) {
      throw new Error(`Error adding book to course: ${error.message}`);
    }
  },

  // Read
  async findById(id) {
    return await CourseBook.findByPk(id);
  },

  async findAll(limit = 100, offset = 0) {
    return await CourseBook.findAndCountAll({ limit, offset });
  },

  async findByCourseid(courseId) {
    return await CourseBook.findAll({ where: { courseId } });
  },

  async findByBookId(bookId) {
    return await CourseBook.findAll({ where: { bookId } });
  },

  // Update
  async update(id, data) {
    try {
      const courseBook = await CourseBook.findByPk(id);
      if (!courseBook) throw new Error('Course-Book relationship not found');
      return await courseBook.update(data);
    } catch (error) {
      throw new Error(`Error updating course-book: ${error.message}`);
    }
  },

  // Delete
  async delete(id) {
    try {
      const courseBook = await CourseBook.findByPk(id);
      if (!courseBook) throw new Error('Course-Book relationship not found');
      return await courseBook.destroy();
    } catch (error) {
      throw new Error(`Error deleting course-book: ${error.message}`);
    }
  },
};

// ==================== STUDENT SCHEDULE CRUD ====================
export const studentScheduleCrud = {
  // Create
  async create(data) {
    try {
      return await StudentSchedule.create(data);
    } catch (error) {
      throw new Error(`Error creating student schedule: ${error.message}`);
    }
  },

  // Read
  async findById(id) {
    return await StudentSchedule.findByPk(id, {
      include: [
        { association: 'Student', attributes: ['firstName', 'lastName', 'studentId'] },
        { association: 'CourseRegistration', attributes: ['status', 'grade'] },
      ],
    });
  },

  async findAll(limit = 100, offset = 0) {
    return await StudentSchedule.findAndCountAll({ limit, offset });
  },

  async findByStudentId(studentId) {
    return await StudentSchedule.findAll({ where: { studentId } });
  },

  async findBySemesterAndYear(semester, year) {
    return await StudentSchedule.findAll({ where: { semester, year } });
  },

  // Update
  async update(id, data) {
    try {
      const schedule = await StudentSchedule.findByPk(id);
      if (!schedule) throw new Error('Student schedule not found');
      return await schedule.update(data);
    } catch (error) {
      throw new Error(`Error updating student schedule: ${error.message}`);
    }
  },

  // Delete
  async delete(id) {
    try {
      const schedule = await StudentSchedule.findByPk(id);
      if (!schedule) throw new Error('Student schedule not found');
      return await schedule.destroy();
    } catch (error) {
      throw new Error(`Error deleting student schedule: ${error.message}`);
    }
  },
};

// ==================== HELPER FUNCTIONS ====================
export async function getStudentTranscript(studentId) {
  const registrations = await CourseRegistration.findAll({
    where: { studentId },
    include: [
      {
        association: 'CourseSection',
        attributes: ['semester', 'year'],
        include: [{ association: 'Course', attributes: ['courseCode', 'name', 'credits'] }],
      },
    ],
  });

  return registrations.map((reg) => ({
    courseCode: reg.CourseSection.Course.courseCode,
    courseName: reg.CourseSection.Course.name,
    credits: reg.CourseSection.Course.credits,
    grade: reg.grade,
    semester: reg.CourseSection.semester,
    year: reg.CourseSection.year,
  }));
}

export async function getCourseBooksRequired(courseId) {
  const courseBooks = await CourseBook.findAll({
    where: { courseId, isRequired: true },
    include: [{ association: 'Book', attributes: ['title', 'author', 'isbn', 'price'] }],
  });

  return courseBooks.map((cb) => ({
    title: cb.Book.title,
    author: cb.Book.author,
    isbn: cb.Book.isbn,
    price: cb.Book.price,
  }));
}

export async function getInstructorSchedule(instructorId) {
  const sections = await CourseSection.findAll({
    where: { instructorId },
    include: [{ association: 'Course', attributes: ['courseCode', 'name'] }],
  });

  return sections.map((section) => ({
    courseCode: section.Course.courseCode,
    courseName: section.Course.name,
    sectionNumber: section.sectionNumber,
    semester: section.semester,
    year: section.year,
    meetingDays: section.meetingDays,
    startTime: section.startTime,
    endTime: section.endTime,
    location: section.location,
    enrolledCount: section.enrolledCount,
    capacity: section.capacity,
  }));
}

export async function getAvailableCourseSections(courseId) {
  return await CourseSection.findAll({
    where: {
      courseId,
      [Op.where]: sequelize.where(
        sequelize.col('enrolledCount'),
        Op.lt,
        sequelize.col('capacity')
      ),
    },
  });
}
