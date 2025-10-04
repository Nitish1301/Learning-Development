//connect with index13.html file
//Promises

//-> Promises handle async operations efficiently.
//-> .then(), .catch(), .finally() are used to process results.
//->Promise callback hell ki problem ko solve karta hai
//-> Chaining prevents callback hell.
//-> async/await improves code readability.

//ex-1
// let promise  = new promise((resolve,reject)=>{
//     console.log("I am a promise");
//     reject("Some error occured");
// });

//ex2
// let promiseone = new promiseHooks(function(resolve,reject){
//     setTimeout(()=>{
//      console.log("Async task is completed")  
//      resolve()
//     },1000)
// })
// promiseone.then(function(){
//     console.log("Promise Consumed")
// })
// output->Async task is completed->Promise Consumed

//ex3
// let promiseone = new promiseHooks(function(resolve,reject){
//     setTimeout(()=>{
//      console.log("Async task is completed")  
//      resolve(username: "nitish", age:20)
//     },1000)
// })
// promiseone.then(function(data){
//     console.log(data)
// })
// output-> Async task is completed ->username: "nitish", age:20

//ex4
// let promiseone = new promiseHooks(function(resolve,reject){
//     setTimeout(()=>{
//      let error = true
//       if(!error){
//          resolve(username: "nitish", pass:"addnjd")
 //       }else{
  //          reject('Error: Something went wrong')
 //       }

//     },1000)
// })
// promiseone.then(function(user){
//     console.log(user)
// }).catch(function(error){
//.     console.log(error)
//}).finally(function(){
//   console.log("the promise is finally resolve and rejected")
//})
// output-> 

//ex5
function getdata(dataId){
    return new Promise((resolve,reject) => {
        setTimeout(()=>{
        console.log("data" , dataId);
        resolve("success");
        },4000);
    });
}
// getdata(1).then((res)=>{
//     console.log(res);
//     getdata(2).then((res)=>{
//         console.log(res);
//         getdata(3).then((res)=>{
//             console.log(res);
//         });
//     });
// });
//or Promise Chain in place of callback hell
getdata(1)
.then((res)=>{
    console.log("gettting data2....");
   return getdata(2);
})
.then((res)=>{
    console.log("gettting data3....");
   return getdata(3);
})
.then((res)=>{
   console.log(res);
})

//ex2
function orderPizza() {
    return new Promise((resolve, reject) => {
        console.log("Ordering pizza... 🍕");

        setTimeout(() => {
            let success = true; // Change to false to test rejection

            if (success) {
                resolve("Pizza is ready! 🍕✅");
            } else {
                reject("Pizza order failed! ❌");
            }
        }, 2000);
    });
}
orderPizza()
    .then((message) => console.log(message))  // If resolved
    .catch((error) => console.log(error))    // If rejected
    .finally(() => console.log("Order process finished. ✅"));

