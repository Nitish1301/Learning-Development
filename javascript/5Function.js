//Function
//A function is a block of code designed to perform a specific task. It helps in reusing code and improving readability.
//Syntax
function functionName(a) {
    value=a;
    return value; // (optional)
    //(ffirf)  after return we write anything they are not execute and considered by computer
}
const returnnvalue = functionName(4);//
console.log(returnnvalue);//output->4

//if i not return value then its place are undefined
function functiionName(a) {
    value=a;
    console.log(value);

}
const returnvalue = functiionName(4);
console.log(returnvalue);//output->4 ,undefined(it. is for return, we doesnt return any value that's it show undefined its show undefined in console)
//if i direct call function without save it in any variable then it not show undefined 

function introduce(username) {
  console.log('Hi');
  console.log(`My Name is ${username || 'Nittu'} `);

}
 introduce('Nitish');
 console.log(introduce);//hi My Name is Nitish 


function fullintroduction(firstname,lastname) {
  console.log('Hi');
  console.log(`My Name is ${firstname || 'Nittu'} ${lastname || "ji"}`);

}
 fullintroduction('Nitish','Gupta');
 console.log(fullintroduction);//hi My Name is Nitish Gupta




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

//Note:
//1.Argument->Passing of value throung a function is known as argument. Ex->function value(e){return e}->call the function:->value(3)
