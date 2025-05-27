let leftarrow = document.querySelector(".fa-less-than");
let rightarrow = document.querySelector(".fa-greater-than");
let slider = document.querySelector(".slider");
let images = document.querySelectorAll("img");
//or let images = document.querySelectorAll(".image");//use queryselectorall for selecting all
var slidercount = 1;
rightarrow.addEventListener("click",()=>{
    if(slidercount<images.length){
    gsap.to(".image",{
        x:`-${slidercount*638.5}`,
        ease:Power3,
        duration:1
    })
    slidercount++;
    
}else{
    gsap.to(".image",{
        x:0,
        ease:Power3,
        duration:1
    })
    slidercount = 1;
}
})
leftarrow.addEventListener("click",()=>{
    if(slidercount >1){
        gsap.to(".image",{
            x:`${(slidercount-2)*638.5}`,
            ease:Power3,
            duration:1
        })
        slidercount--;
       
    }else{
        gsap.to(".image",{
            x:`-${(images.length-1)*638.5}`,
            ease:Power3,
            duration:1
        })
        slidercount = images.length;
        // slidercount--;
    }
})

