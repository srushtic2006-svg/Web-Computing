// Lab 50: Simple Employee Management
const employees = [
  { name: "Amit Kulkarni", age: 29, department: "Engineering", salary: 65000 },
  { name: "Neha Joshi", age: 34, department: "Management", salary: 85000 },
  { name: "Vikram Rao", age: 26, department: "Design", salary: 55000 }
];

let totalSalary = 0;
let highestPaid = employees[0];

console.log("All Employee Details:");
for (let i = 0; i < employees.length; i++) {
  const emp = employees[i];
  console.log(`${emp.name} | Age: ${emp.age} | Dept: ${emp.department} | Salary: ₹${emp.salary}`);
  totalSalary += emp.salary;
  if (emp.salary > highestPaid.salary) {
    highestPaid = emp;
  }
}

console.log("\nEmployee Names:");
for (let i = 0; i < employees.length; i++) {
  console.log("- " + employees[i].name);
}

console.log("\nTotal Salary of All Employees: ₹" + totalSalary);
console.log("Highest Paid Employee:", highestPaid.name, `(₹${highestPaid.salary})`);
