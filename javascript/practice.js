let interval=  setInterval(()=>{},500)  

document.querySelector('.stop').addEventListener("click",()=>{
        // document.querySelector("body").style.backgroundColor = "white"
        clearInterval(interval)
        document.querySelector('h1').innerHTML = "Backgroundcolor changing are stop"
})
document.querySelector('.start').addEventListener("click",()=>{
     interval=  setInterval(()=>{   
         document.querySelector("body").style.backgroundColor = randomcolor()
          document.querySelector('h1').innerHTML = "Backgroundcolor changing are start"
        },500)

          
})
function randomcolor(){
   let randomno1 = Math.floor(Math.random()*256)
   let randomno2 = Math.floor(Math.random()*256)
   let randomno3 = Math.floor(Math.random()*256)
   return `rgb(${randomno1},${randomno2},${randomno3})`
 }
    
  
    
