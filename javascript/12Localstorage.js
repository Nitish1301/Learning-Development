//LocalStorage = LocalStorage is used to store data in the browser permanently until manually deleted. Even after refreshing or closing the browser, data remains saved.
//conect with index15.html

let input = document.querySelector("#input");
let button = document.querySelector("#add");

button.addEventListener("click",()=>{
    let value = input.value;
    localStorage.setItem("name",value);
})

//Concept.

// 📌 1. Store Data in LocalStorage->✔ Saves "Nitish" with key "name" in LocalStorage.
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

