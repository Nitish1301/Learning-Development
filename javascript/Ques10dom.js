//QUES1-Create a h2 heaading element with text "hello js".Append "from apna college student" to this text using js.
let change = document.querySelector("h2");
console.dir(change);
change.innerText = change.innerText + " from apna college student";

//Create 3 div with common class name - "box" .  Access them and add some more unique text to each of them.
//by div[0],div[1],div[2] we can access all div
let divs = document.querySelectorAll(".box");
divs[0].innerText = "Add kar diya 1";
divs[1].innerText = "Add kar diya 2";
divs[2].innerText = "Add kar diya 3";