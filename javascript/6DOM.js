//attach with index.html file
//Document object model (DOM)
//for accesing html in javascript are possible with document
//JavaScript can be used to access, modify, and manipulate HTML elements dynamically.

//1.Selecting Element in DOM
// Select an element by ID
let title = document.getElementById("heading");

// Select elements by class name
let items = document.getElementsByClassName("list-item");

// Select elements by tag name
let paragraphs = document.getElementsByTagName("p");

// (imp)Select the first matching element using querySelector
let firstele = document.querySelector("#my-id/.my-class/my-tag");

// Select all matching elements using querySelectorAll
let allele = document.querySelectorAll("#my-id/.my-class/my-tag");

//return nodelists ,nodes means child or parent.

//2.Modifying Element

let tiitle = document.querySelector("div");

// Change HTML content-yaha ham html content to change kar sakte hai like tag add kar sakte hai like(p,h1,h2)
//inner ka matlab andar ka pura content change kar dena
tiitle.innerHTML = "<h1>Updated Heading</h1>";

//innertext
tiitle.innertext = "abcd";

// Change CSS style
tiitle.style.color = "blue";

// Change text content-use for showing hidden data
tiitle.textContent = "Hello, DOM!";

