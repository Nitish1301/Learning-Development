//connect with index13.html file
//Promises

//-> Promises handle async operations efficiently.
//-> .then(), .catch(), .finally() are used to process results.
//-> Chaining prevents callback hell.
//-> async/await improves code readability.

//ex-1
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

