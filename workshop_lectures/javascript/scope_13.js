
// ==========================================
// 1. FUNCTIONS
// ==========================================

function add(no1, no2) {
    let ans = no1 + no2;
    return ans;
}

let result = add(3, 8);
console.log(result);


// ==========================================
// 2. VARIABLES AND SCOPE
// ==========================================

let name = "Srushti";

if (name == "Srushti") {
    let surname = "Chavan";
    console.log(surname);
}


// ==========================================
// 3. IF-ELSE STATEMENTS
// ==========================================

// Example 1: Age Eligibility

let age = 19;

if (age > 16) {
    console.log("You are allowed to enter");
}
else {
    console.log("You are not allowed to enter");
}


// Example 2: Grading System

let marks = 98;

if (marks > 90) {
    console.log("Grade:A");
}
else if (marks >= 80) {
    console.log("Grade:B");
}
else if (marks >= 70) {
    console.log("Grade:C");
}
else {
    console.log("Grade:F");
}


// ==========================================
// 4. NESTED IF-ELSE
// ==========================================

let username = "Srushti";
let password = 123;

if (username === "Srushti") {
    if (password == 123) {
        console.log("Login Successful");
    }
    else {
        console.log("Login Failed");
    }
}
else {
    console.log("Login Failed");
}


// ==========================================
// 5. SWITCH STATEMENT
// ==========================================

let day = "Tue";

switch (day) {
    case "Mon":
        console.log("Today is Monday");
        break;

    case "Tue":
        console.log("Today is Tuesday");
        break;

    case "Wed":
        console.log("Today is Wednesday");
        break;

    case "Thu":
        console.log("Today is Thursday");
        break;

    case "Fri":
        console.log("Today is Friday");
        break;

    case "Sat":
        console.log("Today is Saturday");
        break;

    case "Sun":
        console.log("Today is Sunday");
        break;

    default:
        console.log("Invalid Input");
}


// ==========================================
// 6. LOGICAL OPERATORS
// ==========================================

// AND (&&)

let user = "svi";
let password1 = 1234;

if (user === "svi" && password1 == 1234) {
    console.log("Valid User");
}


// OR (||)

let age1 = 29;
let isStudent = true;

if (age1 >= 60 || isStudent == true) {
    console.log("You are eligible for the discount");
}


// NOT (!)

let isAvailable = false;

if (!isAvailable) {
    console.log("Not Available");
}


// ==========================================
// 7. LOOPS
// ==========================================

// Example 1: Print numbers from 1 to 10

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// Example 2: Print even numbers from 0 to 20

for (let i = 0; i <= 20; i += 2) {
    console.log(i);
}


// Example 3: Reverse counting from 10 to 1

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


// Example 4: Sum of numbers from 1 to 10

let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum = sum + i;
    console.log(sum);
}


// Example 5: Continue statement (Skip 5 and 8)

for (let i = 0; i < 10; i++) {
    if (i == 5 || i == 8) {
        continue;
    }

    console.log(i);
}


// ==========================================
// 8. EXCEPTION HANDLING (TRY-CATCH)
// ==========================================

// Example 1: Handling an error

let x = 10;

try {
    console.log(y);
}
catch (error) {
    console.log("An error fetched");
}


// Example 2: Throwing a custom error

let filename = "abc.txt";

try {
    if (filename.endsWith("txt")) {
        throw new Error("File format not supported");
    }
}
catch (error) {
    console.log(error.name);
    console.log(error.message);
}
