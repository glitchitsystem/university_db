import { DataTypes } from 'sequelize';
import sequelize from './database.js';

// Instructors Model
export const Instructor = sequelize.define(
  'Instructor',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    phone: {
      type: DataTypes.STRING,
    },
    department: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    officeLocation: {
      type: DataTypes.STRING,
    },
    hireDate: {
      type: DataTypes.DATE,
    },
  },
  {
    timestamps: false,
    tableName: 'instructors',
  }
);

// Students Model
export const Student = sequelize.define(
  'Student',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    studentId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    phone: {
      type: DataTypes.STRING,
    },
    dateOfBirth: {
      type: DataTypes.DATE,
    },
    address: {
      type: DataTypes.STRING,
    },
    major: {
      type: DataTypes.STRING,
    },
    enrollmentDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    tableName: 'students',
  }
);

// Courses Model
export const Course = sequelize.define(
  'Course',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    courseCode: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    credits: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    department: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    prerequisites: {
      type: DataTypes.TEXT,
    },
  },
  {
    timestamps: false,
    tableName: 'courses',
  }
);

// Course Sections Model
export const CourseSection = sequelize.define(
  'CourseSection',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    instructorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    sectionNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    semester: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    enrolledCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    meetingDays: {
      type: DataTypes.STRING,
    },
    startTime: {
      type: DataTypes.TIME,
    },
    endTime: {
      type: DataTypes.TIME,
    },
    location: {
      type: DataTypes.STRING,
    },
  },
  {
    timestamps: false,
    tableName: 'course_sections',
  }
);

// Course Registration Model
export const CourseRegistration = sequelize.define(
  'CourseRegistration',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    sectionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    registrationDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('enrolled', 'waitlisted', 'dropped'),
      defaultValue: 'enrolled',
    },
    grade: {
      type: DataTypes.STRING,
    },
  },
  {
    timestamps: false,
    tableName: 'course_registrations',
  }
);

// Books Model
export const Book = sequelize.define(
  'Book',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    isbn: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    author: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    publisher: {
      type: DataTypes.STRING,
    },
    edition: {
      type: DataTypes.STRING,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
    },
    publicationYear: {
      type: DataTypes.INTEGER,
    },
  },
  {
    timestamps: false,
    tableName: 'books',
  }
);

// Course Books Model (Many-to-Many)
export const CourseBook = sequelize.define(
  'CourseBook',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    bookId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    isRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    timestamps: false,
    tableName: 'course_books',
  }
);

// Student Schedule Model
export const StudentSchedule = sequelize.define(
  'StudentSchedule',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    registrationId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    semester: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    timestamps: false,
    tableName: 'student_schedules',
  }
);

// Define associations
export function setupAssociations() {
  // Instructor has many CourseSection
  Instructor.hasMany(CourseSection, { foreignKey: 'instructorId' });
  CourseSection.belongsTo(Instructor, { foreignKey: 'instructorId' });

  // Course has many CourseSection
  Course.hasMany(CourseSection, { foreignKey: 'courseId' });
  CourseSection.belongsTo(Course, { foreignKey: 'courseId' });

  // Student has many CourseRegistration
  Student.hasMany(CourseRegistration, { foreignKey: 'studentId' });
  CourseRegistration.belongsTo(Student, { foreignKey: 'studentId' });

  // CourseSection has many CourseRegistration
  CourseSection.hasMany(CourseRegistration, { foreignKey: 'sectionId' });
  CourseRegistration.belongsTo(CourseSection, { foreignKey: 'sectionId' });

  // Course has many Book (Many-to-Many)
  Course.hasMany(CourseBook, { foreignKey: 'courseId' });
  CourseBook.belongsTo(Course, { foreignKey: 'courseId' });

  Book.hasMany(CourseBook, { foreignKey: 'bookId' });
  CourseBook.belongsTo(Book, { foreignKey: 'bookId' });

  // Student has many StudentSchedule
  Student.hasMany(StudentSchedule, { foreignKey: 'studentId' });
  StudentSchedule.belongsTo(Student, { foreignKey: 'studentId' });

  // CourseRegistration has one StudentSchedule
  CourseRegistration.hasOne(StudentSchedule, { foreignKey: 'registrationId' });
  StudentSchedule.belongsTo(CourseRegistration, { foreignKey: 'registrationId' });
}
