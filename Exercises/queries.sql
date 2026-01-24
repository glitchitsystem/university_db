SELECT *
FROM books
WHERE author = 'Amanda Kuhn';

SELECT * 
FROM books
WHERE publicationYear != 2010;

SELECT * 
FROM books
WHERE publicationYear > 2010 AND price < 150;

SELECT * 
FROM books
WHERE publicationYear > 2010 OR price < 150;

SELECT *
FROM books
ORDER BY publicationYear DESC;

SELECT *
FROM books
WHERE price > 50
ORDER BY publicationYear DESC;

SELECT books.id, books.title, books.author, books.price, course_books.courseId, course_books.isRequired
FROM books
INNER JOIN course_books
ON books.id = course_books.bookId;

SELECT *
FROM books
LEFT JOIN course_books
ON books.id = course_books.bookId;

SELECT *
FROM books
RIGHT JOIN course_books
ON books.id = course_books.bookId;

SELECT b.id, b.title, b.author, b.price, cb.courseId, cb.isRequired
FROM books b
JOIN course_books cb
ON b.id = cb.bookId;

SELECT COUNT(*) AS RowCount
FROM books;

SELECT AVG(price)
FROM books;

SELECT MIN(price)
from books;

SELECT MAX(price)
from books;

SELECT COUNT(*)
from books
WHERE publicationYear = 2013;

SELECT *
FROM books;

SELECT publicationYear, COUNT(publicationYear)
FROM books
GROUP BY publicationYear;

SELECT publicationYear
FROM books
GROUP BY publicationYear;

SELECT publicationYear, SUM(price)
FROM books
WHERE price > 50
GROUP BY publicationYear
ORDER BY publicationYear DESC;

SELECT DISTINCT publicationYear, author
FROM books;

SELECT *
FROM books
LIMIT 10;

SELECT *
FROM books
ORDER BY price DESC
LIMIT 10;

SELECT *
FROM books
where author LIKE '%r';

SELECT *
FROM books
where author LIKE '%r%';

SELECT *
FROM books
WHERE author LIKE '_____________';
