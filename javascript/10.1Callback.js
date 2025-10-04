//Connect with index10.html

//1.
//🏗1.Main Stack (Call Stack) – Synchronous Execution
// a.Handles synchronous tasks in a LIFO (Last In, First Out) manner.
// b.Executes code line by line.
// c.Blocks execution if a task takes too long.

//2.
//⏳2. Side Stack (Task Queue & Microtask Queue) – Asynchronous Execution
// a.Handles asynchronous tasks like setTimeout(), Promises, and fetch().
// b.Microtask Queue (Promises, queueMicrotask()) runs before the Task Queue (setTimeout, setInterval).
// c.Event Loop moves tasks from the queue to the call stack when it is empty.

//ex.1
console.log("hey");//this is(hey ,hey2,hey4) is synchronous function and it goes to mainstack box
console.log("hey2");
setTimeout(()=>{
    console.log("hey3")
},2000)//this is asynchronous and it goes to sidestack box
console.log("hey4");
//mainstack me shuru me sync function hote hai pahle wo print ho jatte hai fir wo side stack se communicate karta hai through event loop fir sidestack se element mainstack me aate hai(jab uska time complete ho jaata hai ya api se response aa jata hai) fir print hote hai
//ex.2
console.log("hey");//this is(hey ,hey2,hey4) is synchronous function and it goes to mainstack box
console.log("hey2");
setTimeout(()=>{
    console.log("hey3")
},0)//this is asynchronous and it goes to sidestack box
console.log("hey4");
//yaha time zarur zero hai par due to async wo sidestack me rahega aur hey hey2 aur hey4 mainstack me rahenge to wo pahle print ho jaengge

//3.
//Callbacks and Callback hell(Use Promises or async/await instead of deeply nested callbacks or callback hell)
//a.Synchronous Callback 
function greet(name, callback) {
    console.log("Hello, " + name);
    callback();
}

function done() {
    console.log("Callback executed!");
}

greet("Nitish", done);
// Output:
// Hello, Nitish
// Callback executed!

//b.Asynchronous Callback
console.log("Start");

setTimeout(() => {
    console.log("Callback executed!");
}, 2000);

console.log("End");

// Output:
// Start
// End
// Callback executed! (after 2 sec)

//c.Callback hell or Nested Callback (Not use)
setTimeout(() => {
    console.log("Step 1");
    setTimeout(() => {
        console.log("Step 2");
        setTimeout(() => {
            console.log("Step 3");
        }, 1000);
    }, 1000);
}, 1000);


