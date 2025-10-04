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

//for converting string to number use parseInt or  add [+] sign in starting of name
let strr = '23'
console.log(strr)  //'23'
console.log(parseInt(strr))  //23
//or
console.log(+strr)  //23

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

//Method (with argument in js)
 
let messagee = 'Hi , I am Nitish';
let finalmessage = 'I am developer';
let accountnumber = '2339';
 
//1.includes()
console.log(messagee.includes('am'))   //True

//2.indexOf()
console.log(messagee.indexOf('H'))  //0
console.log(messagee.indexOf('am'))  //7
console.log(messagee.indexOf('an'))  //-1
console.log(messagee.indexOf('z'))  //-1(it give -1 if char not exist)

//3.replace() &replaceAll()
console.log(messagee.replace('H','Hello'))  //Hello, I am Nitish
console.log(messagee.replaceAll('a','A'))   //Hi , I Am Nitish(it. replace all a to A in string)

//4.Concat()
console.log(messagee.concat(' ',finalmessage)) //Hi , I am Nitish I am developer
console.log(messagee.concat(' ',finalmessage,' and coder')) //Hi , I am Nitish I am developer and coder

//5.padStart() & padEnd()
console.log(accountnumber.padStart(12,'*'))  //********2339
console.log(accountnumber.padStart(12,'.'))  //........2339
console.log(accountnumber.padEnd(12,'*'))  //2339********

//6.CharAt() & charCodeAt()
console.log(messagee.charAt(2))    //e
console.log(messagee.charCodeAt(4))    //32(charcodeat give ascii value of character)

//split()
console.log(messagee.split())  //[ 'Hi , I am Nitish' ] ->(it put an my string to array box)->and default separator .split()
console.log(messagee.split(' '))  //[ 'Hi', ',', 'I', 'am', 'Nitish' ]
console.log(messagee.split('a'))  //[ 'Hi , I ', 'm Nitish' ]

//very important->
//1.sttr.split()
//Default separator: a comma (,) — BUT only when used explicitly like split(',')
//No separator given: returns the whole string as a single element array

//Example:
const sttr = "hello";
console.log(sttr.split());  
// Output: ["hello"]   — No splitting, whole string stays intact

//2.stttr.split('')
//Separator: empty string ('')
//Splits the string into individual characters

// Example:
const stttr = "hello";
console.log(stttr.split(''));  
// Output: ["h", "e", "l", "l", "o"]

//difference
// str.split()	none	["hello"]
// str.split('')	empty string	["h", "e", "l", "l", "o"]

//3.strrr.split(' ')
// Separator: single space character (' ')
// Splits the string into words (or segments between spaces)
// Each space indicates where to cut the string

// ✅ Example:
const strrr = "I love coding";
console.log(strrr.split(' '));
//Output->["I", "love", "coding"]

