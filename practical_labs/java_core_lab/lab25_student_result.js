// Lab 25: Student Result
const studentName = "Priya Verma";
const subject1 = 78;
const subject2 = 65;
const subject3 = 82;

const totalMarks = subject1 + subject2 + subject3;
const averageMarks = totalMarks / 3;
const result = averageMarks >= 40 ? "Pass" : "Fail";

console.log("Student Name:", studentName);
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks.toFixed(2));
console.log("Result:", result);
