// ===============================
// Section A: Basic
// ===============================

// 1. Display message using alert
alert("Welcome to JavaScript");

// 2. Create variables and print in console
let name = "Ali";
let age = 18;
let city = "Lahore";

console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);

// 3. Add two numbers and display result
let num1 = 10;
let num2 = 5;
let sum = num1 + num2;

console.log("Sum of numbers =", sum);


// ===============================
// Section B: Conditions
// ===============================

// 1. Check if number is even or odd
let number = 7;

if (number % 2 === 0) {
    console.log(number + " is Even");
} else {
    console.log(number + " is Odd");
}


// 2. Check if student passed or failed
let marks = 65;

if (marks >= 50) {
    console.log("Student Passed");
} else {
    console.log("Student Failed");
}


// 3. Check voting eligibility
let personAge = 20;

if (personAge >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}


// ===============================
// Section C: Loops
// ===============================

// 1. Print numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 2. Print even numbers from 1 to 20
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// 3. Multiplication table of 5
for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}


// ===============================
// Section D: Functions
// ===============================

// 1. Function to add two numbers
function addNumbers(a, b) {
    return a + b;
}

let result = addNumbers(4, 6);
console.log("Addition Result:", result);


// 2. Function to return square of a number
function squareNumber(num) {
    return num * num;
}

console.log("Square:", squareNumber(5));


// 3. Function to print Hello Student
function greetStudent() {
    console.log("Hello Student");
}

greetStudent();