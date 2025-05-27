//QUES-Create a toggle button that change the screen to dark mode when clicked and light mode when clicked again.
//connect with index6 html file
let body = document.querySelector("body");
let buttu = document.querySelector("button");
let currmode = "light";//dark
buttu.addEventListener("click", ()=>{
    if(currmode === "light"){
        currmode = "dark";
         console.log(currmode);
        //  body.style.backgroundColor = "#222222";
        //or
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else{
        currmode = "light";
        console.log(currmode);
        // body.style.backgroundColor = "#ffffff";
        //or
        body.classList.add("light");
    }
    
});
