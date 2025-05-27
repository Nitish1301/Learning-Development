let curssor = document.querySelector(".cursor");
let maindiv = document.querySelector(".main");
let img = document.querySelector(".image");

maindiv.addEventListener("mousemove",function(event){
    gsap.to(curssor,{
        x:event.x,
        y:event.y,
        duration:0.4
    })
});
img.addEventListener("mouseenter",function(){
    curssor.innerHTML = "View More"
    gsap.to(curssor,{
        scale:3,
        backgroundColor:"brown"
        
    })
})
img.addEventListener("mouseleave",function(){
        curssor.innerHTML = ""
    gsap.to(curssor,{
        scale:1,
          backgroundColor:"gold",
        
    })
})
