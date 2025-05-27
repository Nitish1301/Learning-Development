//loops and string

//1.for-Loop
//Used when the number of iterations is known beforehand.
for (let i = 1; i <= 5; i++) {
    console.log("Iteration:", i);
}

//2.While-loop
//Used when the number of iterations is unknown, and it runs until the condition is false.
let count = 1;
while (count <= 5) {
    console.log("Count:", count);
    count++;
}

//3.do-while-loop
//Executes the block at least once before checking the condition.
let numm = 1;
do {
    console.log("Number:", numm);
    numm++;
} while (numm <=4);//do while me condition baad me hoti hai kaam hone ke baad

//4.For-of-loop
//Used to iterate over iterable objects like arrays and strings
//1st ex
let numbers = [10, 20, 30, 40];
for (let num of numbers) {
    console.log(num);
}
//2nd ex
let str="nitishgupta";
let size=0;
for(let val of str){
    console.log("val =",val);
    size++;
}
console.log(size);

//5.for-in-loop
//Used to iterate over object properties.
let student = { 
    name: "Nitish", 
    age: 20, 
    course: "BTech" 
};
for (let key in student) {
    console.log(key , ":", student[key]);
}


//String
//1.Declaring string
//You can declare strings using single quotes (' '), double quotes (" "), or backticks (` `) for template literals.
// Using single quotes
let singleQuoteStr = 'Hello, world!';

// Using double quotes
let doubleQuoteStr = "Hello, world!";

// Using template literals (backticks)
let templateLiteralStr = `Hello, world!`;

//Template literals in detail
//Template literals not only allow multi-line strings but also enable string interpolation, meaning you can embed expressions within the string.
let username = "Alice";
let greeting = `Hello ${username}!`;  // ${username} is replaced with the value of name.
//iska kaaam hota hai ki string ke andar hi koi  value put kar sakte hai ex. ${username}.
console.log(greeting); // Output: Hello Alice!

//multi line string with template literal
let multiLine = `This is a string
that spans across
multiple lines.`;
console.log(multiLine);

//2.String concatenation
//using + operator
let greeeting = "Hello";
let ussername = "Alice";
let message = greeeting + ", " + ussername + "!";
console.log(message); // Output: Hello, Alice!
//or using template literal
let message2 = `${greeeting} ${ussername}!`;
console.log(message2); // Output: Hello Alice!

//3.Built in function in string
//for determine length
let text = "JavaScript";
console.log(text.length); // Output: 10

//for determine position
console.log(text[0]);//Output: J

//uppercase and lowercase
console.log(text.toUpperCase()); // Output: JAVASCRIPT
console.log(text.toLowerCase()); // Output: javascript

//For extracting part of string
let part = text.substring(4, 10);
console.log(part); // Output: Script

//String  best feature Eval()
let expression = "5 + 3 * 2";
let result = eval(expression); // 11
console.log(result);
//eval feature se string apne se hi calculate kar lega means sirf hamne (7*2) likha to hame 14 output de dega
