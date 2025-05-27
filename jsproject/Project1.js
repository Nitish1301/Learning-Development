//Connect with index1.html
let buttons = document.querySelectorAll(".button");
let body = document.querySelector("body");
let resetbutton = document.querySelector(".Reset");

//pahle by foreach select one by one button then add event listener if direct add eventlistener in button then it not works
buttons.forEach((buttu)=>{ //buttu is random event name
    // console.log(buttu);
     buttu.addEventListener("click",(event)=>{
        // console.log(event.target.id);
        //event.target give all information about every button
        body.style.backgroundColor = event.target.id;

        //or
        // if(event.target.id === "black"){
        //     body.style.backgroundColor = "black"; //or event.target.id
        // }
        // if(event.target.id === "blue"){
        //     body.style.backgroundColor = "blue"; //or event.target.id
        // }
        // if(event.target.id === "pink"){
        //     body.style.backgroundColor = "pink"; //or event.target.id
        // }
        // if(event.target.id === "yellow"){
        //     body.style.backgroundColor = "yellow"; //or event.target.id
        // }
     })
})

resetbutton.addEventListener("click",()=>{
    body.style.backgroundColor = "white";
})