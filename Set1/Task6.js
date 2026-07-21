//Task 6: Iterate Over Records
let students = [
  { name: "Riya", marks: 78 },
  { name: "Aman", marks: 85 },
  { name: "Zoya", marks: 92 },
  { name: "Kabir", marks: 65 }
];

for (let i = 0; i < students.length; i++) {
  console.log(`${students[i].name}: ${students[i].marks} marks`);
}
// Output:
// Riya: 78 marks
// Aman: 85 marks
// Zoya: 92 marks
// Kabir: 65 marks