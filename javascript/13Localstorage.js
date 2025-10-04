//LocalStorage = LocalStorage is used to store data in the browser permanently until manually deleted. Even after refreshing or closing the browser, data remains saved.
//conect with index15.html
//localstorage console ke bagal me application hoti hai usme hoti hao localstroge

//Syntax of localstorage
let nameinput = document.querySelector("#input1");
let ageinput = document.querySelector("#input2");
let nameelement = document.querySelector(".name-tag")
let ageelement = document.querySelector(".age-tag")

//this is store only for single value like only for name or only for age
// nameelement.innerText = localStorage.getItem('myname')

// input.addEventListener('input',(e)=>{
//     localStorage.setItem('myname',e.target.value);
//     nameelement.innerText=localStorage.getItem('myname')
// })

//Important->Agar hamara data object ke andar hai to usko kaise localstorage me save karenge kyuki localstorage save only string
//Step1->Use JSON.stringyfy(variablename)
//Ex->localstorage.setItem('mydata',JSON.stringyfy(mydata))
//& JSON.parse use for converting string to object

//This is for stor multiple chiz like name ,age,id,dob in one place in inside object
const mydata = JSON.parse(localStorage.getItem('mydata')) || {}

if(mydata.name){ //I use if for avoided undefined if not any value in localstorage then in place of value it show undefined so by using if(mydata.name) it value is null and it doesnt show undefined
nameelement.innerText = mydata.name;
}

if(mydata.age){
    ageelement.innerText = mydata.age;
}

nameinput.addEventListener('input',(e)=>{
   mydata.name = e.target.value;
    localStorage.setItem('mydata',JSON.stringify(mydata))
     nameelement.innerText=e.target.value;
})
ageinput.addEventListener('input',(e)=>{
   mydata.age = e.target.value;
    localStorage.setItem('mydata',JSON.stringify(mydata))
     ageelement.innerText=e.target.value;
})


//Note->Use [localstorage.clear()] for deleting all localstorage save data

//Concept.

// 📌 1. Store Data in LocalStorage->✔ Saves "Nitish" with key "namee" in LocalStorage.
//-> localStorage.setItem("namee", "Nitish");

// 📌 2. Get Data from LocalStorage->✔ Retrieves the stored "name" value.
//-> let name = localStorage.getItem("namee");
//-> console.log(namee); // Output: Nitish

// 📌 3. Remove Specific Data from LocalStorage->✔ Deletes the "name" key-value pair.
//-> localStorage.removeItem("name");

// 📌 4. Clear All Data from LocalStorage->✔ Deletes everything stored in LocalStorage.
//-> localStorage.clear();

// 📌 5. Store an Array in LocalStorage->✔ Convert the array to JSON format before storing.
//-> let fruits = ["Apple", "Mango", "Banana"];
//-> localStorage.setItem("fruits", JSON.stringify(fruits));

