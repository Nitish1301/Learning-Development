let resetbtn = document.querySelector(".reset-btn")
let display = document.querySelector(".num")

let minusbtn = document.querySelector(".btn1")
let addbtn = document.querySelector(".btn2")
let input = document.querySelector(".div2 input")


let addcount = parseInt(localStorage.getItem("add")) || 0;
//count is a variable name or key name
// parseInt->that convert string to integer number
//we use parse int kyuki localstorage me string ke form me sab save hote hai par string ko display nhi kar sakte so by using parseInt we convert string to number aur agar kuch na hoo to 0 print ho jayega
display.innerText = addcount;
addbtn.addEventListener('click',()=>{
    localStorage.setItem('add',addcount++);
    // localStorage.setItem('sub',addcount++);
    display.innerText = localStorage.getItem('add')
    minuscount = addcount-2;
   
})

let minuscount = parseInt(localStorage.getItem('add'))||0;
display.innerText = minuscount;
minusbtn.addEventListener('click',()=>{
    localStorage.setItem('add',minuscount--);
    // localStorage.setItem('sub',minuscount--);
    display.innerText = localStorage.getItem('add');
    addcount =minuscount+2;
})

resetbtn.addEventListener('click',()=>{
    localStorage.clear()
    minuscount =-1
    addcount = 1
    display.innerText =0;
})
input.addEventListener('input',(e)=>{
    addbtn.addEventListener('click',()=>{
      localStorage.setItem('add',addcount+=(parseInt(e.target.value))-1);
       display.innerText = localStorage.getItem('add');
    })
})
input.addEventListener('input',(e)=>{
    minusbtn.addEventListener('click',()=>{
    localStorage.setItem('add',minuscount-=(parseInt(e.target.value))-1);
    
    display.innerText = localStorage.getItem('add');
   
})
})
//Imp Points->
//1.Localstrorage acche se samajh nhi aaya
//2.parseInt->that convert string to integer number