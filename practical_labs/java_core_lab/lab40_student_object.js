// Lab 40: Student Object
const student = {
  name: "Rohan Desai",
  age: 20,
  city: "Pune",
  course: "Computer Science",
  marks: 85
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("City:", student.city);
console.log("Course:", student.course);
console.log("Marks:", student.marks);

student.marks = 92;
student.email = "rohan.desai@example.com";

console.log("Updated Student Object:", student);
