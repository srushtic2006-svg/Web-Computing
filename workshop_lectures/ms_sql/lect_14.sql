select SYSTEM_USER 

select 'hello world'
--unicode
select N'hello world'

select 'नमस्कार'
select N'नमस्कार'

select @@version AS SQLServerversion,
DB_NAME() AS current_db, 
SYSTEM_USER AS Loginname

--CREATION OF DATABASE

CREATE DATABASE TodoAppDB

USE master;
GO
ALTER DATABASE [TodoAppDB] SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
GO
DROP DATABASE [TodoAppDB];
GO

CREATE DATABASE TodoAppDB

--CREATION OF USER TABLE

CREATE TABLE Users(
	UserID int IDENTITY(1,1) CONSTRAINT PK_Users PRIMARY KEY,
	FullName nvarchar (100) NOT NULL,
	Email nvarchar(150) NOT NULL,
	CreatedAt datetime2
		CONSTRAINT DF_Users_CreatedAt DEFAULT GETDATE(),
	CONSTRAINT UQ_Users_Email UNIQUE (Email)
)

select * FROM dbo.users

--CREATION OF CATEGORY TABLE

Create table dbo.Categories(
	CategoryID int IDENTITY(1,1) CONSTRAINT PK_Categories PRIMARY KEY,
	CategoryName nvarchar(50) NOT NULL,
	CONSTRAINT UQ_Catergories_CategoryName UNIQUE(CategoryName)
	)

--CREATION OF TASKS TABLE

CREATE TABLE dbo.Tasks(
	TaskID int IDENTITY(1,1) CONSTRAINT PK_Tasks PRIMARY KEY,
	Title nvarchar(150) NOT NULL,
	Description nvarchar(500) null,
	UserID int NOT NULL,
	CategoryID int NULL,
	Status nvarchar(20) CONSTRAINT DF_Tasks_Status DEFAULT N'Pending',
	DueDate date NULL,
	CreatedAt datetime2 CONSTRAINT DF_Tasks_CreatedAt DEFAULT GETDATE(),
	CONSTRAINT FK_Tasks_Users FOREIGN KEY (UserID) REFERENCES dbo.Users(UserID),
	CONSTRAINT FK_Tasks_Categories FOREIGN KEY (CategoryID) REFERENCES dbo.Categories(CategoryID),
	CONSTRAINT CK_Tasks_Status CHECK (Status IN(N'Pending',N'Progress',N'Completed'))
)

--INSERION OF DATA INTO USER TABLE

INSERT INTO dbo.Users (FullName, Email)
VALUES
    (N'Aarav Sharma', N'aarav.sharma@example.com'),
    (N'Priya Nair', N'priya.nair@example.com'),
    (N'Rohan Verma', N'rohan.verma@example.com'),
    (N'Vikram Mehta', N'vikram.mehta@example.com');

--INSERTION OF DATA INTO CATEGORY TABLE

Insert into Categories(CategoryName)
Values	(N'Personal'),
		(N'Work'),
		(N'Learning'),
		(N'Shopping')

--INSERTION OF DATA INTO TASKS TABLE

INSERT INTO dbo.Tasks (Title, Description, UserID, CategoryID)
VALUES
    -- Personal (CategoryID = 1)
    (N'Book dentist appointment', N'Schedule routine 6-month dental checkup and cleaning', 1, 1),
    (N'Pay electricity bill', N'Clear monthly utility bill online before the due date', 2, 1),
    (N'Clean study desk', N'Organize notebooks, cables, and declutter workspace', 3, 1),

    -- Work (CategoryID = 2)
    (N'Prepare sprint status report', N'Summarize completed tasks and blockers for weekly standup', 4, 2),
    (N'Review pull requests', N'Check teammates code changes and leave review comments on GitHub', 1, 2),
    (N'Update API documentation', N'Add request and response payload examples for new endpoints', 2, 2),

    -- Learning (CategoryID = 3)
    (N'Practice SQL joins', N'Write INNER, LEFT, and RIGHT JOIN queries in SSMS', 3, 3),
    (N'Build REST API endpoints', N'Create CRUD routes and test payloads in Postman', 4, 3),
    (N'Read system design notes', N'Review database indexing and normalization concepts', 1, 3),

    -- Shopping (CategoryID = 4)
    (N'Buy weekly groceries', N'Pick up fresh vegetables, fruits, milk, and whole-grain bread', 2, 4),
    (N'Order USB-C hub', N'Get a multi-port adapter with HDMI and USB 3.0 ports', 3, 4),
    (N'Restock coffee beans', N'Buy medium-roast Arabica coffee beans and paper filters', 4, 4);

--DISPLAYS ALL DATA FROM TASKS

select * from dbo.tasks

--UPDATE THE DUE DATE IN CATEGORY TABLE

update Tasks set DUEDATE='2026-12-31' WHERE TaskID=2
update Tasks set DUEDATE='2026-12-20' WHERE TaskID=4
update Tasks set DUEDATE='2026-12-29' WHERE TaskID=7
	
--DISPLAYS USERS FULLNAME IN DESCENDING ORDER

select * from users order by FullName DESC;

--DISPLAYS THE TOTAL COUNT OF TASKS 

Select count(*) from Tasks

--UPDATE THE STATUS IN CATEGORY TABLE TO COMPLETED

update tasks set STATUS='Completed' WHERE TaskID=4
update tasks set STATUS='Completed' WHERE TaskID=2

--DISPLAYS COUNT OF TASKS WHICH ARE COMPLETED

select count(*) from Tasks where status='Completed'

--GROUB BY

select CategoryID ,count(*) as TotalTasks from Tasks group by CategoryID

--INNER JOIN 

SELECT TaskID,Title,u.UserID,u.FullName
FROM Tasks t
INNER JOIN Users u
ON t.UserID=u.UserID

SELECT TaskID,Title,c.CategoryName,c.CategoryID
from tasks t
left join categories c
on t.CategoryID=c.CategoryID