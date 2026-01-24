# SQL Exercises — Level 1 (Joins)

## HINTS

- You can order by multiple columns.
- Example:
  ```sql
  SELECT last_name, first_name
  FROM STUDENTS
  ORDER BY last_name ASC, first_name ASC;
  ```
- You can use an alias you made in your SELECT in your ORDER BY.
- Example:
  ```sql
  SELECT (first_name || ' ' || last_name) AS full_name
  FROM STUDENTS
  ORDER BY full_name;
  ```

These tasks use the University DB schema in SCHEMA.md (SQLite).
Focus on SELECTs with joins across tables, plus basic grouping.

Tables you’ll use: INSTRUCTORS, STUDENTS, COURSES, BOOKS, COURSE_SECTIONS,
COURSE_REGISTRATIONS, COURSE_BOOKS, STUDENT_SCHEDULES.

1. Course sections with instructor

- Show each section’s section number, semester, year, and course code, sorted by course code and section number. (One join: sections to courses)

2. Student registrations with course

- Show the student’s first and last names with registration date for enrolled registrations, newest first. (One join: registrations to students)

3. Required books per course

- Show each required book’s title and author with the courseId, sorted by courseId and then book title. (One join: course_books to books)

4. Student schedules overview

- Show the student’s first and last names with semester and year for Spring 2024 schedules, sorted by last name. (One join: schedules to students)

5. Instructor teaching load (2020)

- Show each instructor’s first and last names with the number of sections they taught in 2020, highest to lowest. (One join: sections to instructors)

6. Course enrollment by year

- Show each course’s course code and name with the total enrolled across its 2020 sections, highest to lowest. (One join: sections to courses)

7. CS department enrollments

- Show the student’s first and last names with registration status, sorted by last name, limited to 20. (One join: registrations to students)

8. Waitlisted students

- Show the student’s first and last names with sectionId for waitlisted registrations, sorted by sectionId. (One join: registrations to students)

9. Cheapest required book per course

- Show each required book’s title and price with the courseId, sorted by courseId. (One join: course_books to books; no subqueries)

10. Students without registrations

- Show students (first and last names and email) who have no registrations, sorted by last name. (One left join: students to registrations)
