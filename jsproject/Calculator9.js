let string = '';
let button = document.querySelectorAll("button");
let input = document.querySelector("#inputbox");

//make an array of button from array.from(button)
 Array.from(button).forEach((but)=>{
   but.addEventListener("click",(e)=>{
    if(e.target.innerHTML === '='){
        string = eval(string); //string me (eval = evaluate) naam ka ek function hota agar uske andar (7*2) hoga to wah hame evaluate karke means 14 return kar dega
        input.value = string;
    }
    else if(e.target.innerHTML === 'AC'){
      string = '';
            input.value = string;
    }
    else if(e.target.innerHTML === 'DEL'){
      string = string.substring(0,string.length-1);
      input.value = string;
    }
    else{
    string += e.target.innerHTML;
    input.value = string;
    }
   })
 })