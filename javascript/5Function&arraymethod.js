//Function
//A function is a block of code designed to perform a specific task. It helps in reusing code and improving readability.
//Syntax
function functionName(a) {
    value=a;
    return value; // (optional)
    //(ffirf)  after return we write anything they are not execute and considered by computer
}
functionName(4);
console.log(functionName);

//Types of Function Declaration
//1.Named Function
function greet() {
    console.log("Hello Nitish!");
}
greet(); // Output: Hello, Nitish!

//2.Anonymous Function
const greeet = function(a) {
    console.log("Hello Nitish!",a);
};
greeet(5);

//3.(imp) Arrow function
const grreet = () =>{ 
    console.log("Hello Nitish!");
}
//or
//const grreet = () => console.log("Hello Nitish!");

grreet();
//ex of arrow function
const power = (a,b)=>{
    console.log(a**b);
}
power(2,4);


//Using foreach() loop in Array
//Simple example
let numbers = [10, 20, 30, 40];
numbers.forEach(function(num) {
    console.log(num);
});//Output-10 20 30 40


//using arrow function
let names = ["Nitish", "Aman", "Reena"];

names.forEach(name => console.log("Hello, " + name));//Output-Hello, Nitish ,Hello, Aman ,Hello, Reena

//Array Method

//1.Map()-Used when you want to modify each element in an array and return a new array.
let numbeers = [1, 2, 3, 4];
let doubled = numbeers.map((num) => {
   return num * 2;
});
console.log(numbeers);//[1,2,3,4]
console.log(doubled); 
// Output: [2, 4, 6, 8]

//2.filter()-Returns a new array with elements that pass a condition.
let ages = [15, 22, 30, 17, 25];
let adults = ages.filter((age) =>{
   return age >= 18;
});

console.log(adults); 
// Output: [22, 30, 25]

//3.reduce() → Reduces an Array to a Single Value
let nuumbers = [1, 2, 3, 4];
let sum = nuumbers.reduce((prev, curr) =>{
   return  prev + curr;
});
//prev means previous means 1
//current means 2 then 1+2=3 then 3 make previous and current shift from 2 to 3 then prev+curr(3+3)=6 then 6 make prev and current shift from 3 to 4 then prev+curr(6+4)=10 is answer
console.log(sum); 
// Output: 10

//2nd exaple of reduce
let nomber=[2,4,7,9];
let greater = nomber.reduce((prev,curr)=>{
    if(prev>curr) return prev;
    else return curr;
})
console.log(greater);