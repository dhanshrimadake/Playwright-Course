// Variable types in JavaScript

// 1. var - Function-scoped, can be redeclared and updated
var name = "John";
var name = "Jane"; // Can be redeclared
name = "Bob"; // Can be updated
console.log("var example:", name);

// 2. let - Block-scoped, cannot be redeclared but can be updated
let age = 25;
// let age = 30; // Error: Identifier 'age' has already been declared
age = 30; // Can be updated
console.log("let example:", age);

// 3. const - Block-scoped, cannot be redeclared or reassigned
const city = "New York";
// city = "Los Angeles"; // Error: Assignment to constant variable
// const city = "Boston"; // Error: Identifier 'city' has already been declared
console.log("const example:", city);

// Note: const objects/arrays can have their properties/elements modified
const person = { name: "Alice", age: 28 };
person.age = 29; // This is allowed
console.log("const object modified:", person);
