/**
 * Configuration for deterministic data generation
 * Modify SEED to generate different but consistent datasets
 */

export const config = {
  // Seed for Faker - change this to generate different data sets
  // Same seed = Same data every time (deterministic)
  SEED: 12345,

  // Data generation counts
  INSTRUCTORS_COUNT: 120,
  STUDENTS_COUNT: 150,
  COURSES_PER_DEPARTMENT: 12,
  BOOKS_COUNT: 120,
  SECTIONS_PER_COURSE: 12,
  BOOKS_PER_COURSE_MIN: 1,
  BOOKS_PER_COURSE_MAX: 4,
  REGISTRATIONS_PER_STUDENT_MIN: 2,
  REGISTRATIONS_PER_STUDENT_MAX: 5,
};

export default config;
