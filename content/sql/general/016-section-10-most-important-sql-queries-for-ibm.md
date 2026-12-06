---
kind: section
title: "10. Most Important SQL Queries for IBM"
---

Knowing DBMS theory is not enough. You should be comfortable writing SQL queries without looking at examples.

Assume we have this table:

**Employees**

| ID | Name | Department | Salary |
| --- | --- | --- | --- |
| 1 | Aman | IT | 50000 |
| 2 | Rahul | HR | 40000 |
| 3 | Ritesh | IT | 60000 |
| 4 | Karan | Finance | 35000 |
| 5 | Mohit | HR | 45000 |

**Q86. Find the second-highest salary.**

```python
SELECT MAX(Salary)
FROM Employees
WHERE Salary < (
    SELECT MAX(Salary)
    FROM Employees
);
```

Output: `50000`

**Q87. Find the highest salary in each department.**

```python
SELECT Department, MAX(Salary)
FROM Employees
GROUP BY Department;
```

**Q88. Find employees earning more than the average salary.**

```python
SELECT *
FROM Employees
WHERE Salary > (
    SELECT AVG(Salary)
    FROM Employees
);
```

**Q89. Find duplicate records based on employee names.**

```python
SELECT Name, COUNT(*)
FROM Employees
GROUP BY Name
HAVING COUNT(*) > 1;
```

**Q90. Count employees in each department.**

```python
SELECT Department, COUNT(*)
FROM Employees
GROUP BY Department;
```

**Q91. Find the highest-paid employee.**

```python
SELECT *
FROM Employees
ORDER BY Salary DESC
LIMIT 1;
```

`LIMIT` syntax is supported by MySQL and PostgreSQL, but not every SQL database.

**Q92. Find the top three highest salaries.**

```python
SELECT DISTINCT Salary
FROM Employees
ORDER BY Salary DESC
LIMIT 3;
```

**Q93. Find employees whose names start with A.**

```python
SELECT *
FROM Employees
WHERE Name LIKE 'A%';
```

**Q94. Find employees working in IT or HR.**

```python
SELECT *
FROM Employees
WHERE Department IN ('IT', 'HR');
```

**Q95. Find employees whose salary is between 40000 and 60000.**

```python
SELECT *
FROM Employees
WHERE Salary BETWEEN 40000 AND 60000;
```

**Q96. Update an employee's salary.**

```python
UPDATE Employees
SET Salary = 70000
WHERE ID = 3;
```

**Q97. Delete an employee record.**

```python
DELETE FROM Employees
WHERE ID = 5;
```

**Q98. Find the second-highest salary using DENSE_RANK().**

```python
SELECT Salary
FROM (
    SELECT Salary,
           DENSE_RANK() OVER (
               ORDER BY Salary DESC
           ) AS rnk
    FROM Employees
) AS temp
WHERE rnk = 2;
```

**Q99. Find employees who earn the same salary.**

```python
SELECT Salary, COUNT(*)
FROM Employees
GROUP BY Salary
HAVING COUNT(*) > 1;
```

**Q100. Find the department with the maximum number of employees.**

```python
SELECT Department, COUNT(*) AS total
FROM Employees
GROUP BY Department
ORDER BY total DESC
LIMIT 1;
```
