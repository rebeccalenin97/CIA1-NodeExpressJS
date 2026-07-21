//Task 11: Calculate a Derived Value
function getStatus(name, marks) {
  if (marks >= 40) {
    return `${name} has PASSED`;
  } else {
    return `${name} has FAILED`;
  }
}

console.log(getStatus("Riya", 78));
// Output: Riya has PASSED