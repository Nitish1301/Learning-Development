
let form = document.querySelector("form")
let input = document.querySelector(".inpu")
let submit = document.querySelector(".btn1")
let start = document.querySelector(".btn2")
let p1 = document.querySelector(".p1")
let p2 = document.querySelector(".p2")
let guessarray =[];
let randomno = ()=>{
     return Math.floor(Math.random()*100);
    //it generate no. in string so coonvert string to no. by parseint
}


let random=randomno()
start.disabled=true;

form.addEventListener('input',(e)=>{
    e.preventDefault()
     submit.addEventListener('click',()=>{
         if(parseInt(e.target.value)==parseInt(random)){
            submit.disabled=true;
            start.disabled=false;
            p1.innerText="You got it! Congrats"
           
         }
        else if(parseInt(e.target.value)>parseInt(random)){
            p1.innerText = "Too High!"
           
         
        }
         else if(parseInt(e.target.value)<parseInt(random)){
            p1.innerText = "Too Low!"
           
            
        }
            guessarray.push(e.target.value) //make array for displaying all value that are given by user
           p2.innerText='Your Guess:'+guessarray.join(" ")
           form.reset();  //for empty the form 
      })
      start.addEventListener('click',()=>{
        submit.disabled=false;
            start.disabled=true;
            random =randomno();
            p1.innerText=" "
            p2.innerText=" "
            guessarray=[];
            
      })
    if(e.target.value<0 || e.target.value>100){
        alert("Please enter a number between 0 and 100!");
    }
})



//Imp Point to Remeber->
//1.for Lock the button-> document.getElementById("myBtn").disabled = true;
//2.we use form.reset() form empty the form 
//3.form.addEventListener('input',(e)=>{-> we use form.addd in place of this we also use input.add but in case of input.add if we ress enter then it not directly submit for submissinon we click submit button but we use form.add and we press enter then it work as submit button
//4.we make array for storing value in them and for displaying all value that are given by user if i not use array then every time value update and display only updated value on screen 
//5. we use parseint if string are present then it convert to no. so proper calculation take place