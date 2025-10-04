const lrselectbox =document.querySelector(".lr")
const tbselectbox =document.querySelector(".tb")
const modeselectbox =document.querySelector(".mode")
const inputbox = document.querySelector("form")
const showbutton = document.querySelector("button")
const slide = document.querySelector(".slide")
const cross = document.querySelector(".fa-xmark")
const h3 = document.querySelector(".snackbar h3")
const p = document.querySelector(".snackbar p")
const snackbar = document.querySelector(".snackbar")

const mode =()=>{
        if(modeselectbox.value=="success"){
           p.innerHTML=`<i class="fa-solid fa-check"></i>`
           document.querySelector(".toast-container").style.display="block";
   
        }
        else if(modeselectbox.value=="error"){
          p.innerHTML=`<i class="fa-solid fa-exclamation"></i>`
          
        }
        else if(modeselectbox.value=="warning"){
          p.innerHTML=`<i class="fa-solid fa-triangle-exclamation"></i>`
           
        }
        else{
            p.innerHTML=`<i class="fa-solid fa-circle-info"></i>`
          
        }
}

showbutton.addEventListener("click",()=>{
  
        
    

    
    if(lrselectbox.value=="left"){
       if(tbselectbox.value=="top"){
           document.querySelector(".tl").style.display="block";
             document.querySelector(".bl").style.display="none";
               document.querySelector(".br").style.display="none";
                 document.querySelector(".tr").style.display="none";
       }
    }
   else if(tbselectbox.value=="left"){
        if(modeselectbox.value=="bottom"){
            mode();
             document.querySelector(".tl").style.display="none";
             document.querySelector(".bl").style.display="block";
               document.querySelector(".br").style.display="none";
                 document.querySelector(".tr").style.display="none";
        }
    }
   else if(tbselectbox.value=="right"){
        if(modeselectbox.value=="top"){
            mode();
             document.querySelector(".tl").style.display="none";
             document.querySelector(".bl").style.display="none";
               document.querySelector(".br").style.display="none";
                 document.querySelector(".tr").style.display="block";
        }
    }
   else {
            mode();
             document.querySelector(".tl").style.display="none";
             document.querySelector(".bl").style.display="none";
               document.querySelector(".br").style.display="block";
                 document.querySelector(".tr").style.display="none";
        }
    
    
   
})
slide.addEventListener("change",()=>{
document.querySelector(".time").textContent=slide.value+"s";
})