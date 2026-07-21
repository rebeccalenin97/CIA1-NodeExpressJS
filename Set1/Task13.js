//Task 13: Format Output with Template Literals
let student = {
  name: "Riya",
  rollNumber: "21CS045",
  marks: 78,
  isPassed: true
};

console.log(`Student Summary:
Name: ${student.name}
Roll Number: ${student.rollNumber}
Marks: ${student.marks}
Result: ${student.isPassed ? "Passed" : "Failed"}`);
// Output:
// Student Summary:
// Name: Riya
// Roll Number: 21CS045
// Marks: 78
// Result: Passed