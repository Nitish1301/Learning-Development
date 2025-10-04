//connect with index11.html file
//1.synchronous hota kya hai?
//Ans1-sync matlab ek ke baad dusra hoga ,jab tak ek complete na ho ,dusra shuru nhi hoga
function syncTask() {
    console.log("Task 1 is running...");
    console.log("Task 2 is running...");
    console.log("Task 3 is running...");
}
syncTask();
//In this example, the tasks run one after another. Task 2 will not start until Task 1 finishes, and Task 3 will not start until Task 2 finishes.

//2.ashyncnorous hota kya hai?
//Ans2-Async matlab saare kaam ek sath shuru kar do, jiska jawab pahle aa jaye usko de dena
//if i use -1.setTimeout ,2.setInterval , 3.Promises , 4.fetch , 5.Axios , 6.XMLHttprequest then it is asynchronous function
function asyncTask() {
    //setTimeout(callback,time)
    // const task = ()=>{
    //     console.log("Task 1 is done");
    // };
    // setTimeout(task,2000);
    //or
    setTimeout(() => {
        console.log("Task 1 is done.");
    }, 2000);
    //yaha settimeout ki andar api call ka function  rakh sakte hai ki jab waha se redponse aaye tab ye code chale iski wajah se aur code ko wait na karna pade
    console.log("Task 2 is running...");
}
asyncTask();
//Here, Task 2 runs immediately, and Task 1 runs after a delay (using setTimeout), but the code doesn’t block Task 2 from running while waiting for Task 1 to finish.

//NOTE - JS is synchronous not asynchronous ,but by performing some condition ,qwe make it asynchronous

