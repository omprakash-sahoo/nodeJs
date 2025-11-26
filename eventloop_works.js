// q1.js
const fs = require("fs");
const a = 100;

setImmediate(() => console.log("setImmediate")); // A
fs.readFile(__filename, () => {
  console.log("File Reading CB"); // C (file read callback)
});
setTimeout(() => console.log("Timer expired"), 0); // B

function printA() {
  console.log("a =", a);
}
printA();

console.log("Last line of the file.");

//output
// a = 100
// Last line of the file.
// Timer expired
// setImmediate
// File Reading CB
