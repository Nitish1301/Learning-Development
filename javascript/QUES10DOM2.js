//QUES-Create a new button  give through js it a text "Clickme", background color of red and text color white;
//Insert the buuton as the first element inside the body tag
//CONNECT with index4
let body = document.querySelector("body");
let button = document.createElement("button");
button.innerText = "ClickMe";
//inside body then use prepend for first element at body
body.prepend(button);
button.style.backgroundColor = "red";
button.style.color = "white";

//QUES2-Create a  p tag in html give it a class . Now create a new class in class and try to append this class to the <p> element . Did you notice how you overwrite the class name when you add a new one? solve this problem using class list.
//class means attribute ki baat ho rahi
let para = document.querySelector("p");
para.setAttribute("class","newclass");//set attribute is use for changing attribute value
//yaha ek twist hai jabhi new class add  karte hai to purane class wali style nahi aaply hoti new class me style hat jati hai iska solution hai
//Classlist - for  adding previous style in new class which make in js
 para.classList.add("newclass");