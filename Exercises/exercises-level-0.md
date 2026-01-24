# SQL Exercises — Level 0 (Basics)

These beginner tasks use the University DB schema in SCHEMA.md (SQLite).
Focus on simple SELECTs, filters, sorting, and basic aggregations.

Tables you’ll use: INSTRUCTORS, STUDENTS, COURSES, BOOKS, COURSE_SECTIONS.

1. List all students

- Show all students with every available field.

2. Instructor names

- Show the first and last names of all instructors, sorted by last name.

3. Courses in a department

- Show the course code, name, and department for courses in the Computer Science department.

4. Most recently enrolled students

- Show students’ first and last names with their enrollment date, newest first, limited to 10.

5. Count all courses

- Return the total number of courses.

6. Distinct course departments

- List all unique departments from the courses, sorted alphabetically.

7. Find books by author

- Show the title, author, and price for books where the author name contains "Smith".

8. Sections by year

- Show the id, courseId, sectionNumber, and year for sections in 2020, sorted by courseId.

9. 3+ credit courses

- Show the course code, name, and credits for courses with at least 3 credits, sorted by credits (high to low) and then course code.

10. Instructors hired recently

- Show the first and last names with hire date for instructors hired on or after 2019-01-01, sorted by hire date.
