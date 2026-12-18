# **Todo App MS SQL Server: Tables Definitions and Sample data with Practical labs**

This lab defines the three core tables of the Todo application database - `Users`, `Categories`, and `Tasks` - and then seeds them with sample data.

- `Users` stores the people who own tasks.
- `Categories` stores the reusable list of task categories.
- `Tasks` stores each to-do item and links back to its owner and category.

## Microsoft's official Transact-SQL (T-SQL) reference:

[Transact-SQL reference (Database Engine)](https://learn.microsoft.com/en-us/sql/t-sql/language-reference) - the full language reference; use the search box to look up a specific statement or function by name.

## **Create the database**

Run the statement below once, from any query window, to create it if it is missing. `DB_ID(N'TodoAppDB')` returns `NULL` when no database with that name exists yet, so the `CREATE DATABASE` only runs the first time; running this block again later is safe and does nothing on subsequent runs.

``` sql
-- Create TodoAppDB only if it does not already exist on this server.
IF DB_ID(N'TodoAppDB') IS NULL
BEGIN
    CREATE DATABASE TodoAppDB;
END
GO
```

## **Select the database first**

Every statement below is schema-qualified (`dbo.Users`, `dbo.Tasks`, …) but **not** database-qualified, so it runs against whichever database is currently active for the query window - not necessarily `TodoAppDB`. Running these statements while a different database is selected creates the tables, or inserts the seed data, in the wrong place.

Before running any block in this lab, target `TodoAppDB` using one of the following:

- **SSMS database dropdown** - In the toolbar of the query window, open the **Available Databases** dropdown and select `TodoAppDB` before executing any statement. Re-check the dropdown after opening a new query tab, since each tab has its own context.
- **`USE` statement** - Run `USE TodoAppDB; GO` as the first statement in the query window. It is included at the top of the script below.
- **Fully qualified names** - Prefix every table with the database name, e.g. `TodoAppDB.dbo.Users`, so the statement runs against `TodoAppDB` regardless of which database the dropdown has selected. The verification query at the end shows this alternative.

## **Users table**

``` sql
-- Target TodoAppDB explicitly so this script does not run against whatever
-- database happens to be selected in the SSMS dropdown.
USE TodoAppDB;
GO

-- dbo is SQL Server's default schema and acts as an object namespace.
CREATE TABLE dbo.Users
(
    -- Generate sequential user IDs and make each ID unique.
    UserID     int IDENTITY(1, 1) CONSTRAINT PK_Users PRIMARY KEY,
    -- A full name is required and can contain up to 100 Unicode characters.
    FullName   nvarchar(100) NOT NULL,
    -- An email is required and can contain up to 150 Unicode characters.
    Email      nvarchar(150) NOT NULL,
    -- Store only the bcrypt hash of the password, never the plain text password.
    PasswordHash nvarchar(255) NOT NULL,
    -- GETDATE() is used when CreatedAt is omitted from an INSERT.
    CreatedAt  datetime2
        CONSTRAINT DF_Users_CreatedAt DEFAULT GETDATE(),
    -- Prevent two users from registering the same email address.
    CONSTRAINT UQ_Users_Email UNIQUE (Email)
);
```

## **Categories table**

``` sql
-- Categories are stored separately so each name is defined only once.
CREATE TABLE dbo.Categories
(
    -- Generate and uniquely identify each category.
    CategoryID   int IDENTITY(1, 1) CONSTRAINT PK_Categories PRIMARY KEY,
    CategoryName nvarchar(50) NOT NULL,
    -- Prevent duplicate category names such as two "Work" rows.
    CONSTRAINT UQ_Categories_CategoryName UNIQUE (CategoryName)
);
```

## **Tasks table**

``` sql
CREATE TABLE dbo.Tasks
(
    -- Generate and uniquely identify each task.
    TaskID      int IDENTITY(1, 1) CONSTRAINT PK_Tasks PRIMARY KEY,
    Title       nvarchar(150) NOT NULL,
    -- Description is optional; SQL NULL means "no value supplied".
    Description nvarchar(500) NULL,
    -- Every task must have an owner.
    UserID      int           NOT NULL,
    -- A task may have no category.
    CategoryID  int           NULL,
    -- Use Pending when an INSERT omits Status.
    Status      nvarchar(20)
        CONSTRAINT DF_Tasks_Status DEFAULT N'Pending',
    -- A task may be created without a due date.
    DueDate     date          NULL,
    -- Record the server's local date and time when the task is created.
    CreatedAt   datetime2
        CONSTRAINT DF_Tasks_CreatedAt DEFAULT GETDATE(),
    -- Require Task.UserID to match an existing Users.UserID.
    CONSTRAINT FK_Tasks_Users
        FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID),
    -- A non-NULL Task.CategoryID must match an existing category.
    CONSTRAINT FK_Tasks_Categories
        FOREIGN KEY (CategoryID) REFERENCES dbo.Categories(CategoryID),
    -- Reject any status outside the agreed workflow values.
    CONSTRAINT CK_Tasks_Status
        CHECK (Status IN (N'Pending', N'In Progress', N'Completed'))
);
```

## **Sample data**

The statements below seed the three tables with:

- 3 users.
- 4 categories: `Personal`, `Work`, `Learning`, `Shopping`.
- 12 tasks, one per user for each category (3 users × 4 categories = 12 tasks).

### **Add users**

`PasswordHash` values below are placeholders only, shown to satisfy the `NOT NULL` constraint. Never insert a real plain-text password or a hash captured from a live account; always let the application hash a real password with bcrypt before storing it.

``` sql
INSERT INTO dbo.Users (FullName, Email, PasswordHash) VALUES
    (N'Amit Kumar',  N'amit.kumar@example.com',   N'$2b$12$placeholderHashForAmitKumar000000000000000000'),
    (N'Aditi Sharma', N'aditi.sharma@example.com', N'$2b$12$placeholderHashForAditiSharma0000000000000000'),
    (N'Rohan Mehta',  N'rohan.mehta@example.com',  N'$2b$12$placeholderHashForRohanMehta00000000000000000');
```

### **Add categories**

``` sql
INSERT INTO dbo.Categories (CategoryName) VALUES
    (N'Personal'),
    (N'Work'),
    (N'Learning'),
    (N'Shopping');
```

### **Add tasks**

These inserts hard-code `UserID` and `CategoryID` values instead of using subqueries, to keep the syntax simple for a first SQL lab. This only works because `IDENTITY(1, 1)` assigns sequential numbers starting at 1, and the `Users` and `Categories` tables are empty before you run the inserts above. If you insert extra users or categories, or run the scripts out of order, re-check the actual IDs with `SELECT * FROM dbo.Users;` and `SELECT * FROM dbo.Categories;` before reusing this exact script.

Based on the insert order above:

| UserID | FullName     |
|--------|--------------|
| 1      | Amit Kumar   |
| 2      | Aditi Sharma |
| 3      | Rohan Mehta  |

| CategoryID | CategoryName |
|------------|--------------|
| 1          | Personal     |
| 2          | Work         |
| 3          | Learning     |
| 4          | Shopping     |

The tasks below also deliberately vary:

- `Status` - all three supported values are used: `Pending`, `In Progress`, and `Completed`.
- `DueDate` - a mix of past dates, future dates, and `NULL` (no due date set yet), since `DueDate` is optional.
- `Description` - one task is given `NULL` to show that `Description` is also optional.

``` sql
-- Note on '' inside a string literal (e.g. today''s below): a single quote
-- cannot appear inside a '...' string on its own, because T-SQL would read it
-- as the end of the string. Doubling it up as '' is the escape sequence for
-- one literal apostrophe, so N'today''s class.' is stored as today's class.
-- Amit Kumar (UserID = 1): one task per category.
INSERT INTO dbo.Tasks (Title, Description, UserID, CategoryID, Status, DueDate) VALUES
    (N'Book annual health checkup',
     N'Visit the doctor for a yearly check-up.',
     1, 1, N'Completed', '2026-12-05'),
    (N'Submit weekly timesheet',
     N'Fill in work hours for the week and submit it.',
     1, 2, N'In Progress', '2026-12-18'),
    (N'Practice SQL joins',
     N'Redo the join examples from today''s class.',  -- '' = escaped ' (today's)
     1, 3, N'Pending', '2026-12-22'),
    (N'Buy a new laptop charger',
     NULL,
     1, 4, N'Completed', '2026-12-10');

-- Aditi Sharma (UserID = 2): one task per category.
INSERT INTO dbo.Tasks (Title, Description, UserID, CategoryID, Status, DueDate) VALUES
    (N'Plan weekend trip',
     N'Decide where to go and what to pack.',
     2, 1, N'Pending', NULL),
    (N'Reply to pending emails',
     N'Reply to messages that are still waiting for a response.',
     2, 2, N'Completed', '2026-12-11'),
    (N'Practice basic SELECT queries',
     N'Try SELECT, WHERE, and ORDER BY on the sample tables.',
     2, 3, N'In Progress', '2026-12-30'),
    (N'Buy a desk lamp',
     N'Need better light for studying at night.',
     2, 4, N'Pending', '2027-01-05');

-- Rohan Mehta (UserID = 3): one task per category.
INSERT INTO dbo.Tasks (Title, Description, UserID, CategoryID, Status, DueDate) VALUES
    (N'Renew passport',
     N'Collect documents and submit the renewal form.',
     3, 1, N'Pending', '2027-01-15'),
    (N'Prepare slides for team meeting',
     N'Make a short slide deck about this week''s work.',  -- '' = escaped ' (week's)
     3, 2, N'In Progress', '2026-12-19'),
    (N'Read first chapter on databases',
     N'Learn what a database is and why it is used.',
     3, 3, N'Completed', '2026-12-08'),
    (N'Buy grocery items',
     N'Weekly grocery shopping for the house.',
     3, 4, N'Pending', NULL);
```

### **Verify the seed data**

Run this query to confirm each user has exactly one task per category (expect 12 rows, each with `TaskCount = 1`):

``` sql
-- Count how many tasks each user has in each category, so the result can be
-- checked against the expected seed data (one task per user per category).
SELECT
    u.FullName,       -- Owner of the task, from dbo.Users.
    c.CategoryName,   -- Category the task belongs to, from dbo.Categories.
    COUNT(*) AS TaskCount  -- Number of dbo.Tasks rows for this user/category pair.
FROM dbo.Tasks t
-- Match each task to its owner; every task has exactly one user (FK_Tasks_Users),
-- so this INNER JOIN never drops rows from dbo.Tasks.
INNER JOIN dbo.Users u ON u.UserID = t.UserID
-- Match each task to its category; every seeded task has a category, so this
-- INNER JOIN also keeps all 12 rows (a task with a NULL CategoryID would be
-- excluded by this INNER JOIN).
INNER JOIN dbo.Categories c ON c.CategoryID = t.CategoryID
-- Collapse the joined rows into one summary row per user/category combination.
GROUP BY u.FullName, c.CategoryName
-- List results alphabetically by user, then by category, for easy scanning.
ORDER BY u.FullName, c.CategoryName;
```

Alternative, fully qualified version - use this if you are not certain the query window's database dropdown is set to `TodoAppDB`, since it targets the right database regardless of the current selection:

``` sql
-- Same check as above, but with every table prefixed by TodoAppDB so the
-- query runs against the right database even if a different one is selected.
SELECT
    u.FullName,
    c.CategoryName,
    COUNT(*) AS TaskCount
FROM TodoAppDB.dbo.Tasks t
INNER JOIN TodoAppDB.dbo.Users u ON u.UserID = t.UserID
INNER JOIN TodoAppDB.dbo.Categories c ON c.CategoryID = t.CategoryID
GROUP BY u.FullName, c.CategoryName
ORDER BY u.FullName, c.CategoryName;
```

## **Practical Labs**

**Instructions:**

- Make sure the query window targets `TodoAppDB` (see **Select the database first**) before running any lab below.
- Write one `SELECT` statement per lab; do not modify the table data.
- Attempt each lab yourself first. If you are unsure of a clause's syntax, check the [Transact-SQL reference](https://learn.microsoft.com/en-us/sql/t-sql/language-reference) (see **Reference documentation**) before checking the **Hints** section.
- Where a lab mentions an expected row count, use it to check your own result.

### **Lab 1: List all users**

Write a query that returns every column for every row in `dbo.Users`.

### **Lab 2: List specific columns**

Write a query that returns only the `FullName` and `Email` columns from `dbo.Users`.

### **Lab 3: List categories alphabetically**

Write a query that returns every row in `dbo.Categories`, sorted alphabetically by `CategoryName`.

### **Lab 4: Filter tasks by status - Pending**

Write a query that returns every task from `dbo.Tasks` where `Status` is `'Pending'`.

### **Lab 5: Filter tasks by status - Completed**

Write a query that returns every task where `Status` is `'Completed'`. Compare the row count with Lab 4.

### **Lab 6: Sort tasks by due date, earliest first**

Write a query that returns `Title`, `Status`, and `DueDate` from `dbo.Tasks`, sorted from the earliest due date to the latest.

### **Lab 7: Sort tasks by due date, latest first**

Repeat Lab 6, but sort from the latest due date to the earliest.

### **Lab 8: Find users by name pattern**

Write a query that returns every user whose `FullName` starts with the letter `A`.

### **Lab 9: Find tasks with no due date**

Write a query that returns every task where `DueDate` has not been set.

### **Lab 10: Find tasks with a due date**

Write a query that returns every task where `DueDate` has been set. The row counts from Lab 9 and Lab 10 should add up to the total number of tasks.

### **Lab 11: Find tasks with no description**

Write a query that returns every task where `Description` has not been supplied.

### **Lab 12: List the distinct statuses in use**

Write a query that returns each unique value stored in the `Status` column of `dbo.Tasks`, with no duplicates.

### **Lab 13: Count all tasks**

Write a query that returns the total number of rows in `dbo.Tasks`.

### **Lab 14: Count tasks per status**

Write a query that returns each `Status` value together with how many tasks have that status.

### **Lab 15: Count tasks per category, with a minimum**

Write a query that returns each `CategoryID` together with how many tasks belong to it, but only for categories with more than two tasks.

### **Lab 16: Show each task with its owner's name**

Write a query that combines `dbo.Tasks` with `dbo.Users` so that each row shows the task `Title` alongside the owning user's `FullName`.

### **Lab 17: Show each task with its owner and category**

Extend Lab 16 so that each row also shows the `CategoryName` the task belongs to.

### **Lab 18: List the five earliest due tasks**

Write a query that returns only the first five tasks, ordered by `DueDate` ascending, showing `Title` and `DueDate`.

### **Lab 19: Label each task's urgency**

Write a query that returns `Title`, `DueDate`, and a new column named `Urgency`. `Urgency` should show `'Overdue'` when `DueDate` is earlier than today's date and `Status` is not `'Completed'`, `'Done'` when `Status` is `'Completed'`, and `'On Track'` for everything else.

### **Lab 20: Find users who have completed at least one task**

Write a query that returns the `FullName` of every user who owns at least one task with `Status` equal to `'Completed'`.

## **Practical Labs: Data Manipulation (DML)**

**Instructions:**

- Labs 1–20 were read-only `SELECT` queries. Labs 21 onward write `INSERT`, `UPDATE`, and `DELETE` statements that change the data in `TodoAppDB`, so each change persists until you change it again.
- Before an `UPDATE` or `DELETE`, run the equivalent `SELECT` with the same `WHERE` clause first and check the rows it returns — this confirms you are about to change only the rows you intend to.
- Always include a `WHERE` clause on `UPDATE` and `DELETE` unless a lab explicitly says otherwise; an `UPDATE` or `DELETE` with no `WHERE` clause affects every row in the table.
- If you want to return the tables to their Lab 1–20 starting state, re-run the `CREATE TABLE` and `INSERT` statements from the top of this document after dropping the tables (see Lab 34).

### **Lab 21: Insert a new user**

Write an `INSERT` statement that adds yourself as a new row in `dbo.Users`, supplying `FullName`, `Email`, and a placeholder `PasswordHash`. Never insert a real password or a hash captured from a live account. Leave `CreatedAt` out of the column list so its default applies.

### **Lab 22: Insert a new task for an existing user**

Write an `INSERT` statement that adds a new task to `dbo.Tasks` for the user you created in Lab 21, linking it to an existing `CategoryID`. Since `UserID` is assigned automatically by `IDENTITY`, look it up first instead of guessing it.

### **Lab 23: Insert multiple rows in a single statement**

Write a single `INSERT` statement that adds two new categories, `'Health'` and `'Finance'`, to `dbo.Categories` in one statement rather than two.

### **Lab 24: Update a single task's status**

Pick one existing `TaskID` and write an `UPDATE` statement that changes that task's `Status` from `'Pending'` to `'In Progress'`.

### **Lab 25: Update due dates for every task in a category**

Write an `UPDATE` statement that pushes every `DueDate` in a chosen `CategoryID` back by 7 days. Skip any task whose `DueDate` is `NULL`, since there is no date to shift.

### **Lab 26: Preview rows before deleting them**

Write a `SELECT` statement that returns every row a planned `DELETE` would remove — for example, every `Completed` task with a `DueDate` before a cutoff date you choose. Run it and inspect the result before writing any `DELETE` statement.

### **Lab 27: Delete rows matching a confirmed condition**

Using the exact condition you verified in Lab 26, write a `DELETE` statement that removes those rows from `dbo.Tasks`. Re-run the Lab 26 `SELECT` afterward and confirm it now returns zero rows.

## **Practical Labs: Schema Changes (DDL)**

**Instructions:**

- Labs 28 onward write `ALTER TABLE`, `CREATE TABLE`, `CREATE INDEX`, and `DROP TABLE` statements that change the shape of `TodoAppDB`, not just its data.
- Run each lab's statement once; a repeated `CREATE TABLE`, `CREATE INDEX`, or `ALTER TABLE ... ADD CONSTRAINT` with the same name fails with an "already exists" error, since object names must be unique within the database.
- Do not run any statement that drops `dbo.Users`, `dbo.Categories`, or `dbo.Tasks` for real — doing so removes the data every earlier lab depends on. Lab 34 explains how to see the relevant error safely instead.

### **Lab 28: Add a nullable column to an existing table**

Write an `ALTER TABLE` statement that adds a `PhoneNumber nvarchar(20) NULL` column to `dbo.Users`.

### **Lab 29: Add a CHECK constraint to an existing column**

Write an `ALTER TABLE ... ADD CONSTRAINT` statement that adds a `CHECK` constraint to `dbo.Categories.CategoryName`, rejecting empty strings.

### **Lab 30: Increase a column's maximum length**

Write an `ALTER TABLE ... ALTER COLUMN` statement that widens `dbo.Tasks.Title` from `nvarchar(150)` to `nvarchar(200)`.

### **Lab 31: Create an index to speed up a common lookup**

Write a `CREATE INDEX` statement on `dbo.Tasks(DueDate)` to support queries like Lab 6, Lab 7, and Lab 18, which filter and sort by `DueDate`.

### **Lab 32: Create a new table with a foreign key**

Write a `CREATE TABLE` statement for a new `dbo.TaskComments` table with `CommentID` (identity primary key), `TaskID` (`NOT NULL`, foreign key to `dbo.Tasks`), `CommentText` (`NOT NULL`), and `CreatedAt` (defaulting to `GETDATE()`). Then insert one sample comment for an existing `TaskID`.

### **Lab 33: Drop a column that is no longer needed**

Write an `ALTER TABLE ... DROP COLUMN` statement that removes the `PhoneNumber` column added in Lab 28.

### **Lab 34: Drop a table and understand dependency order**

Write a `DROP TABLE` statement that removes `dbo.TaskComments`, the table created in Lab 32 — nothing else references it, so this succeeds. Then, without running it, write what you expect SQL Server to report if you executed `DROP TABLE dbo.Categories;` while `dbo.Tasks.CategoryID` is still constrained by `FK_Tasks_Categories`.

## **Hints**

**Lab 1:** Use `SELECT * FROM dbo.Users;`. The asterisk `*` means "every column".

**Lab 2:** Replace `*` with the column names you want, separated by commas: `SELECT FullName, Email FROM dbo.Users;`.

**Lab 3:** Add `ORDER BY CategoryName` after the `FROM` clause: `SELECT * FROM dbo.Categories ORDER BY CategoryName;`. `ORDER BY` sorts ascending (A→Z, smallest→largest) by default.

**Lab 4:** Add a `WHERE` clause: `SELECT * FROM dbo.Tasks WHERE Status = N'Pending';`. SQL Server string literals use single quotes; the `N` prefix marks a Unicode string so it matches the `nvarchar` column.

**Lab 5:** Same shape as Lab 4 - just change the comparison value: `... WHERE Status = N'Completed';`.

**Lab 6:** Add `ORDER BY DueDate` at the end of the query. Ascending is the default, so you do not need to write `ASC` explicitly.

**Lab 7:** Add `DESC` immediately after the column name: `ORDER BY DueDate DESC`.

**Lab 8:** Use `LIKE` with the `%` wildcard: `WHERE FullName LIKE N'A%'`. `%` matches any sequence of zero or more characters, so this matches any name starting with `A` (expect 2 rows: Amit Kumar and Aditi Sharma).

**Lab 9:** Use `WHERE DueDate IS NULL`. You cannot write `WHERE DueDate = NULL` - SQL Server requires `IS NULL` to test for a missing value.

**Lab 10:** Use `WHERE DueDate IS NOT NULL`, the opposite of Lab 9.

**Lab 11:** Same pattern as Lab 9, applied to a different column: `WHERE Description IS NULL`.

**Lab 12:** Use `SELECT DISTINCT Status FROM dbo.Tasks;`. `DISTINCT` removes duplicate values from the result set.

**Lab 13:** Use `SELECT COUNT(*) AS TaskCount FROM dbo.Tasks;`. `COUNT(*)` counts rows, including rows that contain `NULL` in some column.

**Lab 14:** Combine `COUNT(*)` with `GROUP BY`: `SELECT Status, COUNT(*) AS TaskCount FROM dbo.Tasks GROUP BY Status;`. Every column in the `SELECT` list that is not inside an aggregate function must also appear in `GROUP BY`.

**Lab 15:** Add a `HAVING` clause after `GROUP BY`: `SELECT CategoryID, COUNT(*) AS TaskCount FROM dbo.Tasks GROUP BY CategoryID HAVING COUNT(*) > 2;`. `WHERE` filters individual rows before grouping; `HAVING` filters the groups after `COUNT(*)` has been calculated.

**Lab 16:** Use an inner join: `SELECT t.Title, u.FullName FROM dbo.Tasks t INNER JOIN dbo.Users u ON u.UserID = t.UserID;`. The `ON` clause tells SQL Server which column in each table identifies matching rows. Giving each table a short alias (`t`, `u`) keeps column references unambiguous and easy to read.

**Lab 17:** Extend the Lab 16 query with a second `INNER JOIN`: add `INNER JOIN dbo.Categories c ON c.CategoryID = t.CategoryID` and include `c.CategoryName` in the `SELECT` list. A query can join more than two tables by chaining additional `INNER JOIN ... ON` clauses.

**Lab 18:** Use `SELECT TOP (5) Title, DueDate FROM dbo.Tasks ORDER BY DueDate ASC;`. `TOP (n)` only returns a meaningful "first n" result when combined with `ORDER BY`; without it, which 5 rows you get is not guaranteed.

**Lab 19:** Use a `CASE` expression inside the `SELECT` list, for example: `CASE WHEN DueDate < CAST(GETDATE() AS date) AND Status <> N'Completed' THEN N'Overdue' WHEN Status = N'Completed' THEN N'Done' ELSE N'On Track' END AS Urgency`. `CASE` checks its `WHEN` conditions from top to bottom and uses the first one that matches, so put the most specific condition first. `CAST(GETDATE() AS date)` drops the time portion so you are comparing two dates, not a date against a date-and-time value.

**Lab 20:** Use a subquery with `IN`: `SELECT FullName FROM dbo.Users WHERE UserID IN (SELECT UserID FROM dbo.Tasks WHERE Status = N'Completed');`. An `EXISTS` subquery or an `INNER JOIN` combined with `DISTINCT` would also work - try more than one approach and confirm they return the same `FullName` values.

**Lab 21:** `INSERT INTO dbo.Users (FullName, Email, PasswordHash) VALUES (N'Your Name', N'you@example.com', N'$2b$12$placeholderHashForYourName00000000000000000');`. Omitting `CreatedAt` lets the `DF_Users_CreatedAt` default supply `GETDATE()`.

**Lab 22:** First find your new `UserID`: `SELECT UserID FROM dbo.Users WHERE Email = N'you@example.com';`. Then insert the task using that value: `INSERT INTO dbo.Tasks (Title, UserID, CategoryID, Status) VALUES (N'My first task', <UserID>, 1, N'Pending');`.

**Lab 23:** `INSERT INTO dbo.Categories (CategoryName) VALUES (N'Health'), (N'Finance');`. A single `INSERT ... VALUES` can list more than one row, each in its own parentheses, separated by commas.

**Lab 24:** `UPDATE dbo.Tasks SET Status = N'In Progress' WHERE TaskID = <value>;`. The `WHERE` clause limits the change to that one row; without it, every row in `dbo.Tasks` would be updated.

**Lab 25:** `UPDATE dbo.Tasks SET DueDate = DATEADD(day, 7, DueDate) WHERE CategoryID = <value> AND DueDate IS NOT NULL;`. `DATEADD(day, 7, DueDate)` adds 7 days to each row's existing value; the `IS NOT NULL` guard documents that rows with no due date are intentionally left unchanged.

**Lab 26:** `SELECT * FROM dbo.Tasks WHERE Status = N'Completed' AND DueDate < '2026-12-10';`. Running the equivalent `SELECT` before a `DELETE` lets you confirm exactly which rows match the condition, with no risk of losing data if the condition turns out to be wrong.

**Lab 27:** `DELETE FROM dbo.Tasks WHERE Status = N'Completed' AND DueDate < '2026-12-10';`. Reuse the exact condition you verified in Lab 26. Re-running that `SELECT` afterward should return 0 rows, confirming the `DELETE` removed only the intended ones.

**Lab 28:** `ALTER TABLE dbo.Users ADD PhoneNumber nvarchar(20) NULL;`. A nullable column can be added instantly regardless of how many rows already exist, because every existing row simply receives `NULL` in the new column.

**Lab 29:** `ALTER TABLE dbo.Categories ADD CONSTRAINT CK_Categories_CategoryName_NotEmpty CHECK (LEN(CategoryName) > 0);`. By default, `ALTER TABLE ... ADD CONSTRAINT CHECK` validates every existing row; if any row already violates the condition, the statement fails and the constraint is not added.

**Lab 30:** `ALTER TABLE dbo.Tasks ALTER COLUMN Title nvarchar(200) NOT NULL;`. You must repeat `NOT NULL` (or omit it to make the column nullable) because `ALTER COLUMN` redefines the column's full type, not just its size.

**Lab 31:** `CREATE INDEX IX_Tasks_DueDate ON dbo.Tasks(DueDate);`. SQL Server does not automatically index a column just because it is used in `WHERE` or `ORDER BY` - an index is a separate object you create explicitly when a query pattern needs faster lookups.

**Lab 32:**

``` sql
CREATE TABLE dbo.TaskComments
(
    CommentID   int IDENTITY(1, 1) CONSTRAINT PK_TaskComments PRIMARY KEY,
    TaskID      int NOT NULL CONSTRAINT FK_TaskComments_Tasks REFERENCES dbo.Tasks(TaskID),
    CommentText nvarchar(500) NOT NULL,
    CreatedAt   datetime2 CONSTRAINT DF_TaskComments_CreatedAt DEFAULT GETDATE()
);

INSERT INTO dbo.TaskComments (TaskID, CommentText) VALUES (1, N'Looks good, approved.');
```

**Lab 33:** `ALTER TABLE dbo.Users DROP COLUMN PhoneNumber;`. Dropping a column fails if any constraint still references it - for example, a `DEFAULT` or `CHECK` constraint on that column must be dropped first with `ALTER TABLE ... DROP CONSTRAINT <name>`. Lab 28's `PhoneNumber` has no such constraint, so this statement succeeds directly.

**Lab 34:** `DROP TABLE dbo.TaskComments;` succeeds because nothing else references it. Running `DROP TABLE dbo.Categories;` while `FK_Tasks_Categories` still exists would raise an error such as "Could not drop object 'dbo.Categories' because it is referenced by a FOREIGN KEY constraint" - SQL Server refuses to drop a table that a foreign key still depends on. The constraint (`ALTER TABLE dbo.Tasks DROP CONSTRAINT FK_Tasks_Categories;`) or the child table (`DROP TABLE dbo.Tasks;`) would need to be removed first, before `dbo.Categories` could be dropped.