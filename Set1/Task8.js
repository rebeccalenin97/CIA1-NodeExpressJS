//Task 8: Add & Find
let students = [
  { name: "Riya", marks: 78 },
  { name: "Aman", marks: 85 },
  { name: "Zoya", marks: 92 },
  { name: "Kabir", marks: 65 }
];

students.push({ name: "Neha", marks: 88 });

let topStudent = students[0];
for (let i = 1; i < students.length; i++) {
  if (students[i].marks > topStudent.marks) {
    topStudent = students[i];
  }
}

console.log("Updated list:", students);
console.log("Top student:", topStudent.name, "with", topStudent.marks, "marks");
// Output:
// Updated list: [ {name:"Riya",marks:78}, {name:"Aman",marks:85}, {name:"Zoya",marks:92}, {name:"Kabir",marks:65}, {name:"Neha",marks:88} ]
// Top student: Zoya with 92 marks