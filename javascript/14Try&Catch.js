//If i want to print any variable without define this

//console.log(a);
//console.log("chal jaa"); //->nahi chalega kyuki upar wala code error hai to ye bhi nhi chalega

//then it show error-> 14Try&Catch.js:2 Uncaught ReferenceError: a is not define at 14Try&Catch.js:2:13
//and then i want to run my next code so it doesnt run because upper code not run due to this remaining all code that below error code that not run

//Try & Catch->use for avoided error then remaining code are work
//agar ham jaan rahe hai kisi bhi code me error aa sakta hai to usme try and catch laga de jises usme error aaye bhi to uske baad wale code par effect na pade 

//1.This shows [Reference Error]

try{
    console.log(a)
}catch(error){
    //console.log(error)
       //->for seeing result in form of object so use dir
    //console.dir(error)
       //->for only displaying message that inside error object we use error.message
     console.dir(error.message)
}
console.log("chal gaya")
console.log(10)

//2.This shows [Type Error]
 
const user={
    name:"nittu",
    age:33
}

// console.log(user.address) //show undefined
// console.log(user.address.city) //show Type error

try{
    console.log(user.address.city)
}catch(error){
    console.dir(error)
}finally{  //finally ka maatlab hai error aaye ya nhi tum itna code to run hi kar do jitna finally ke andar hai
    console.log("Run every time")
}
//finally not use so much only for learning
console.log(24)

//yaha maine catch use kiya hai to finally bhi run hoga aur uske baad wale code bhi run honge

//finally also run without catch

try{
    console.log(user.address.city)
}finally{  //it run every time
    console.log("Run every time")
}

console.log(23)  //ye run nhi hoga kyuki maine catck nhi use kiya yaha sirf finally wala code run hoga
//yaha maine catch use nhi kiya hai to finally bas run hoga aur uske baad wale code nhi run honge
//Note->
//1.How to read error->Uncaught ReferenceError: a is not define at 14Try&Catch.js:2:13-> likha hai 14Try&Catch.js:2:13 means tryand catch.js ki file me line no. 2 aur character 13 me error hai
//2.finally not use so much only for learning
//3.We basically use try and catch for asynchronous [async & await] agar api call kar rahe aur response aane me time lag raha to use try and catch for loading if api need time
//ex->.  try{
 //  const startbtn= async()=>{
 //   let resp = await fetch(`https://quoteslate.vercel.app/api/quotes/random?minLength=80&maxLength=80`)
 //   let data = await resp.json()
 //console.log(data)
 //   }catch(err){
 //    console.log(err);
 //}
  
