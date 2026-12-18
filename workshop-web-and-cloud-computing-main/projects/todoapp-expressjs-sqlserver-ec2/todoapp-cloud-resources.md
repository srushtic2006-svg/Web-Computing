# Deploy Express.js with SQL Server on Windows Server EC2

## 1. Launch an EC2 instance

- Open AWS Console → EC2 → Launch Instance.
- Select **Windows Server 2022**.
- Choose an instance type (`t3.medium` or higher recommended).
- Configure storage.
- Create or select a key pair.
- Allow inbound RDP (TCP 3389) from your public IP.

## 2. Connect to Windows Server

- Connect using Remote Desktop (RDP).
- Retrieve the Windows Administrator password from AWS.
- Log in to the server.

## 3. Install Node.js

Download and install the LTS version from:

<https://nodejs.org/>

Alternatively, use WinGet:

```         
winget install OpenJS.NodeJS.LTS --exact
```

Verify installation:

```         
node -v
npm -v
```

## 4. Install SQL Server

Download SQL Server Express:

<https://www.microsoft.com/en-us/sql-server/sql-server-downloads>

- Install SQL Server Database Engine.
- Install SQL Server Management Studio (SSMS).
- Enable TCP/IP in SQL Server Configuration Manager.
- Configure SQL Server to listen on port `1433`.
- Restart SQL Server.

Create a database and application login using SSMS:

```         
CREATE DATABASE TodoAppDB;
GO

CREATE LOGIN expressjs
WITH PASSWORD = 'YourStrongPassword@123';
GO

USE TodoAppDB;
GO

CREATE USER expressjs FOR LOGIN expressjs;
GO

ALTER ROLE db_owner ADD MEMBER expressjs;
GO
```

## 5. Copy your Express.js project

Create an application directory:

```         
mkdir C:\apps\todo-app
cd C:\apps\todo-app
```

Copy your Express.js project into this directory.

## 6. Install dependencies

```         
npm install
npm install mssql dotenv
```

Create a `.env` file:

```         
PORT=3000
DB_SERVER=localhost
DB_PORT=1433
DB_NAME=TodoAppDB
DB_USER=expressjs
DB_PASSWORD=YourStrongPassword@123
```

Make sure your application loads environment variables:

```         
require("dotenv").config();
```

## 7. Start the application

```         
node app.js
```

Make sure your Express application listens on port 3000:

```         
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

Test locally:

```         
http://localhost:3000
```

## 8. Access the application remotely

Open your EC2 instance's Security Group and add an inbound rule:

| Type       | Port | Source         |
|------------|------|----------------|
| Custom TCP | 3000 | Your public IP |

Access your application:

```         
http://EC2-PUBLIC-IP:3000
```

Do not expose SQL Server port 1433 publicly. Express connects to SQL Server locally.

## 9. Keep the application running

Keep the terminal window open.

------------------------------------------------------------------------

**Deployment flow:**

`EC2 → Windows Server → Node.js → SQL Server → Express.js → Browser`