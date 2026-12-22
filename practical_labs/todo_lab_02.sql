--lab 1

select * from users

--lab 2

select FullName , Email from users

--lab 3

select * from Categories order by CategoryName asc;

--lab 4

select * from tasks where status= 'Pending';

--lab 5

select * from tasks where status= 'Completed';

--lab 6

select Title, status, DueDate from tasks order by DueDate asc;

--lab 7

select Title, status, DueDate from tasks order by DueDate desc;

--lab 8

select FullName from users where FUllName like N'A%';

--lab 9

select * from tasks where DueDate is null;

--lab 10

select * from tasks where DueDate is not null;

--lab 11

select * from tasks where Description is null;

--lab 12

select distinct status from tasks;

--lab 13

select count(*) from tasks

--lab 14

select status,count(*) from tasks group by status

--lab 16

select t.Title, u.FullName from tasks t inner join users u on u.UserID = t.UserID;

--lab 17

select t.Title, u.FullName, c.CategoryName from tasks t inner join users u on u.UserID = t.UserID inner join Categories c on c.CategoryID = t.CategoryID;

--lab 18

select top (5) Title, DueDate from tasks order by DueDate asc;

--lab 19

select Title, DueDate,
    case
        when DueDate < cast(getdate() as date) and status <> N'Completed' then N'Overdue'
        when status = N'Completed' then N'Done'
        else N'On Track'
    end as Urgency
from tasks;

--lab 20

select FullName from users where UserID in (select UserID from tasks where status = N'Completed');

--lab 21

insert into users (FullName, Email, PasswordHash) values (N'Srushti Chavan', N'srushti.chavan@example.com', N'$2b$12$placeholderHashForSrushtiChavan00000000000000');

--lab 22

select UserID from users where Email = N'srushti.chavan@example.com';
insert into tasks (Title, UserID, CategoryID, status) values (N'My first task', 4, 1, N'Pending');

--lab 23

insert into Categories (CategoryName) values (N'Health'), (N'Finance');

--lab 24

update tasks set status = N'In Progress' where TaskID = 3;

--lab 25

update tasks set DueDate = dateadd(day, 7, DueDate) where CategoryID = 1 and DueDate is not null;

--lab 26

select * from tasks where status = N'Completed' and DueDate < '2026-12-10';

--lab 27

delete from tasks where status = N'Completed' and DueDate < '2026-12-10';
select * from tasks where status = N'Completed' and DueDate < '2026-12-10';

--lab 28

alter table users add PhoneNumber nvarchar(20) null;

--lab 29

alter table Categories add constraint CK_Categories_CategoryName_NotEmpty check (len(CategoryName) > 0);

--lab 30

alter table tasks alter column Title nvarchar(200) not null;

--lab 31

create index IX_Tasks_DueDate on tasks(DueDate);

--lab 32

create table TaskComments (
    CommentID int identity(1, 1) constraint PK_TaskComments primary key,
    TaskID int not null constraint FK_TaskComments_Tasks references tasks(TaskID),
    CommentText nvarchar(500) not null,
    CreatedAt datetime2 constraint DF_TaskComments_CreatedAt default getdate()
);
insert into TaskComments (TaskID, CommentText) values (1, N'Looks good, approved.');

--lab 33

alter table users drop column PhoneNumber;

--lab 34

drop table TaskComments;
-- drop table Categories; -- Do not run: fails due to FK_Tasks_Categories foreign key constraint in dbo.Tasks.
```[cite: 5]
