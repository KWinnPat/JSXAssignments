// Declare a function named calculateArea that takes two parameters, length and width, and returns the area of a rectangle. Call the function with values 8 and 5 and log the result to the console.

function calculateArea(length, width) {
  return length * width;
}
console.log(calculateArea(8, 5));

// Write a function called greetUser that takes a parameter name and defaults to the string "User" if no value is provided. The function should return a greeting message. Call the function with and without providing a name and log the results.

function greetUser(name = "User") {
  return `Hello, ${name}!`;
}
console.log(greetUser("Alice"));
console.log(greetUser());

// Declare a function expression using the arrow function syntax. The function should take two parameters, base and exponent, and return the result of raising the base to the power of the exponent. Call the function with values 2 and 3 and log the result.

const power = (base, exponent) => {
  return Math.pow(base, exponent);
};
console.log(power(2, 3));

// Create an anonymous function expression that calculates the square of a given number. Assign this function expression to a variable called square. Use the square function to calculate the square of 9 and log the result.

const square = function (num) {
  return num * num;
};
console.log(square(9));
