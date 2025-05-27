//Connect with index14.html file
//Async-Await

// a.->async makes a function return a Promise.
// b.->await pauses execution until a Promise resolves/rejects.
function getdata(dataId){
    return new Promise((resolve,reject) => {
        setTimeout(()=>{
        console.log("data" , dataId);
        resolve("success");
        },2000);
    });
}
//hame isme console me getalldata call karna padega
async function getalldata(){
    console.log("Getting data1....");
    await getdata(1);
    console.log("Getting data2....");
    await getdata(2);
    console.log("Getting data3....");
    await getdata(3);
    console.log("Getting data4....");
    await getdata(4);
}

//yaha bin call kiye direct execute ho jayega iss method ko bolte hai IIFE(Immediately Invoked Function Expression)
// (async function (){
//     console.log("Getting data1....");
//     await getdata(1);
//     console.log("Getting data2....");
//     await getdata(2);
//     console.log("Getting data3....");
//     await getdata(3);
//     console.log("Getting data4....");
//     await getdata(4);
// })();
//NOTE->It is same like callback hell or promises but it is best from both and easy to understand