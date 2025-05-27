//operators

//1.Arithmetic operator
let a = 10;
let b = 3;

console.log("a + b =" ,a + b);  // Addition: 13
console.log("a - b =" ,a - b);  // Subtraction: 7
console.log(a * b);  // Multiplication: 30
console.log(a / b);  // Division: approx. 3.33
console.log(a % b);  // Modulus: 1
console.log(a ** b); // 10 raised to 3 equals 1000

// Increment & Decrement
a++; // now a is 11
b--; // now b is 2

//2.Assignment operator
let c = 5;
c += 3; // Equivalent to c = c + 3; c is now 8
c -= 2; // c is now 6
c *= 2; // c is now 12
c /= 4; // c is now 3
c %= 2; // c is now 1 (3 % 2)

//3.Comparison operator
let x = 10;
let y = '10';

console.log(x == y);   // true (value equality with type coercion)
console.log(x === y);  // false (strict equality, no type coercion)
console.log(x != y);   // false
console.log(x !== y);  // true
console.log(x > 5);    // true
console.log(x < 20);   // true
console.log(x >= 10);  // true
console.log(x <= 9);   // false

//4.Logical operator
let isSunny = true;
let isWarm = false;

console.log(isSunny && isWarm); // false (AND: both conditions must be true)
console.log(isSunny || isWarm); // true  (OR: at least one condition is true)
console.log(!isSunny);          // false (NOT: inverts the boolean value)

//5.Bitwise operator
let m = 5;    // Binary: 0101
let n = 3;    // Binary: 0011

console.log(m & n);  // Bitwise AND: 1 (0001)
console.log(m | n);  // Bitwise OR: 7 (0111)
console.log(m ^ n);  // Bitwise XOR: 6 (0110)
console.log(~m);     // Bitwise NOT: -6 (inverts bits)
console.log(m << 1); // Left shift: 10 (1010)
console.log(m >> 1); // Right shift: 2 (0010)

//Conditional statement

//1.If statement

// let age = 20;

// if (age >= 18) {
//   console.log("You are an adult.");
// }

//2.If else
let age = 16;

if (age >= 18) {
  console.log("You are an adult.");
} 
else {
  console.log("You are a minor.");
}

//3.If else If else
let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} 
else if (score >= 80) {
  console.log("Grade: B");
} 
else if (score >= 70) {
  console.log("Grade: C");
} 
else {
  console.log("Grade: D");
}

//4.Switch statement
let fruit = "apple";

switch (fruit) {
  case "apple":
    console.log("Apples are red or green.");
    break;
  case "banana":
    console.log("Bananas are yellow.");
    break;
  case "orange":
    console.log("Oranges are orange.");
    break;
  default:
    console.log("Unknown fruit.");
    break;
}
