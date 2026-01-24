-- SQL Solutions — Level 0 (Basics)

-- 1. List all students
SELECT *
FROM STUDENTS;

-- 2. Instructor names
SELECT firstName, lastName
FROM INSTRUCTORS
ORDER BY lastName ASC;

-- 3. Courses in a department
SELECT courseCode, name, department
FROM COURSES
WHERE department = 'Computer Science';

-- 4. Most recently enrolled students
SELECT firstName, lastName, enrollmentDate
FROM STUDENTS
ORDER BY enrollmentDate DESC
LIMIT 10;

-- 5. Count all courses
SELECT COUNT(*) AS courseCount
FROM COURSES;

-- 6. Distinct course departments
SELECT DISTINCT department
FROM COURSES
ORDER BY department ASC;

-- 7. Find books by author (contains "Smith")
SELECT title, author, price
FROM BOOKS
WHERE author LIKE '%Smith%';

-- 8. Sections by year (2020)
SELECT id, courseId, sectionNumber, year
FROM COURSE_SECTIONS
WHERE year = 2020
ORDER BY courseId ASC;

-- 9. 3+ credit courses
SELECT courseCode, name, credits
FROM COURSES
WHERE credits >= 3
ORDER BY credits DESC;

-- 10. Instructors hired recently (on or after 2019-01-01)
SELECT firstName, lastName, hireDate
FROM INSTRUCTORS
WHERE hireDate >= '2019-01-01'
ORDER BY hireDate ASC;
