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
//async-await callback aur promise ki problem ko khatam kar deta hai aur line wise code ko run karta means agar ham instagram me login kar aur hamne apna username aur password dala to pahle username hi check hoga agar ye galat hua to reject kar denge agar sahi hua to fir passsword check karenge
//issi tarah isme pahle getdata(1) chalega fir agar succes hua tabhi getdata(2) chalega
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
getalldata()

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