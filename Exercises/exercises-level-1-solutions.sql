-- SQL Solutions — Level 1 (Joins)

-- 1. Sections with course code (one join)
SELECT cs.sectionNumber, cs.semester, cs.year,
       c.courseCode
FROM COURSE_SECTIONS AS cs
JOIN COURSES AS c ON cs.courseId = c.id
ORDER BY c.courseCode ASC, cs.sectionNumber ASC;

-- 2. Enrolled registrations (one join)
SELECT s.firstName, s.lastName,
       r.registrationDate
FROM COURSE_REGISTRATIONS AS r
JOIN STUDENTS AS s ON r.studentId = s.id
WHERE r.status = 'enrolled'
ORDER BY r.registrationDate DESC;

-- 3. Required books by courseId (one join)
SELECT cb.courseId,
       b.title, b.author
FROM COURSE_BOOKS AS cb
JOIN BOOKS AS b ON b.id = cb.bookId
WHERE cb.isRequired = 1
ORDER BY cb.courseId ASC, b.title ASC;

-- 4. Student schedules (Spring 2024) (one join)
SELECT s.firstName, s.lastName,
       ss.semester, ss.year
FROM STUDENT_SCHEDULES AS ss
JOIN STUDENTS AS s ON s.id = ss.studentId
WHERE ss.semester = 'Spring' AND ss.year = 2024
ORDER BY s.lastName ASC;

-- 5. Instructor teaching load (2026) (one join)
SELECT i.firstName, i.lastName,
       COUNT(*) AS sectionCount
FROM INSTRUCTORS AS i
JOIN COURSE_SECTIONS AS cs ON cs.instructorId = i.id
WHERE cs.year = 2026
GROUP BY i.id
ORDER BY sectionCount DESC;

-- 6. Course enrollment in 2026 (one join)
SELECT c.courseCode, c.name AS courseName,
       SUM(cs.enrolledCount) AS totalEnrolled
FROM COURSES AS c
JOIN COURSE_SECTIONS AS cs ON cs.courseId = c.id
WHERE cs.year = 2026
GROUP BY c.id
ORDER BY totalEnrolled DESC;

-- 7. Students with registration status (one join)
SELECT s.firstName, s.lastName,
       r.status
FROM COURSE_REGISTRATIONS AS r
JOIN STUDENTS AS s ON s.id = r.studentId
ORDER BY s.lastName ASC
LIMIT 20;
