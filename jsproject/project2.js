let box = document.querySelector(".box");

//for finding current date and time we make one line code(const now = new Date();)
//by set interval we show what we change in every ssecond in code
setInterval(()=>{
    const date = new Date();
  box.innerHTML = date.toLocaleTimeString();
},1000)