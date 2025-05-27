//connect with index5 file
//Event in js
//Syntax--
// element.event = ()=> {
// Code to execute when event occurs
//};
//Multiple type of event-
//1. click-	When an element is clicked 
//1.2. Onclick->it is used in html same as click but click use in js and onclick used in html
//2. mouseover-	When mouse hovers over an element
//3. mouseout-	When mouse leaves an element
//4. keydown-	When a key is pressed down
//5. keyup-	When a key is released
//6. change-	When an input value changes
//7. submit-	When a form is submitted
//8. load-	When the page or an image is loaded


let div1 = document.querySelector("#div");
div1.onclick = () =>{
    alert("Button clicked!");
  };

  //or by Addlistener-Using addEventListener allows multiple event handlers on the same element and provides better flexibility.
 //syntax-
 //node.addeventlistener(event,callback)
// By the use of eventlistener we have multiple work on same element
  let div2 = document.querySelector("#div2");
  div2.addEventListener("click",()=> {
    alert("open console");
  });

  //removeeventlistener-It is used for removing event listener from multiple event listener
  div2.addEventListener("click",()=> {
    console.log("Button was clicked-handeler1");
  });

  div2.addEventListener("click",()=> {
    console.log("Button was clicked!-handeler2");
  });

  const handler3 = ()=>{
    console.log("Button was clicked -handler3" );
  };q
  div2.addEventListener("click",handler3);

  div2.addEventListener("click",()=> {
    console.log("Button was clicked!-handler4");
  });

  //removelistener

  div2.removeEventListener("click",handler3);

  //Event object-
  //The event object (event) contains information about the event that occurred, such as the event type, target element, mouse position, key pressed, and more.
    div1.addEventListener("click",(event) =>{
      console.log(event.type);  // Type of event (e.g., "click", "keydown")
      console.log(event.target);  // Element that triggered the event
      console.log(event.clientX, event.clientY);  // Mouse coordinates
      console.log(event.key);  // Key pressed (for keyboard events)
      console.log(event.ctrlKey, event.shiftKey, event.altKey);  // Modifier keys
});
