//attach with index3.html file
//getattribute(atr)-to get the attribute value
let para = document.querySelector("p");
console.log(para.getAttribute("class"));// Output-para

//for changing attribute value  use -setattribute
//ex agar class attribute ke andar para hai to usko change kar dega from newlass
console.log(para.setAttribute("class","newclass"));

//for changing style
let changestyle = document.querySelector("h2");
changestyle.style.color = "yellow";
changestyle.style.fontSize = "3rem";

//Insert element
//Step-1 - to create what we insert like p,h1,h2,button
//Lets createelement
let newbtn = document.createElement("button");
newbtn.innerText = "ClickMe";
//abhi ye button html ke code me gaya nhi to isko bhejne ke 4 tarike hote hai

//1.node.Append()-add at end of node(tag like p,h2,div) (inside)
let divs = document.querySelector("div");//divs are node
// divs.append(newbtn);
// let button = document.querySelector("button");
// button.style.fontSize = "2rem";

//1.1 node.appendchild() - select child tag in parent
let list = document.createElement("ul");
list.innerHTML = "<li>item4</li>";
let heading = document.querySelector("h2");
heading.appendchild(list);


//2.node.prepend()- add at the start of node() (inside)
// divs.prepend(newbtn);

//3.node.before()-add before the node(outside)
// divs.before(newbtn);

//3.node.after()-add after the node(outside)
divs.after(newbtn);

//Delete element
//node.remove()
let parra = document.querySelector(".para");
parra.remove();//it remove para class tag

//node.removechild()
let remdiv = document.querySelector("div");
let child = remdiv.querySelector("p");
remdiv.removeChild(child);