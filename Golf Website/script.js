let body = document.querySelector("body")
let cursor = document.querySelector(".cursor")
let blurcursor = document.querySelector(".cursor-blur")
let h4all = document.querySelectorAll(".nav1 h4")
let button1 = document.querySelectorAll(".nav2 button")
let button2 = document.querySelector(".About-us-slider button")
let card = document.querySelectorAll(".card-container .card")
let slide = document.querySelectorAll(".tilt-slide img")
let tiltheading = document.querySelector(".tilt-heading a")
let forward = document.querySelector(".forward")
let elem1 = document.querySelector(".elem1")
let elem2 = document.querySelector(".elem2")
let elem3 = document.querySelector(".elem3")
body.addEventListener("mousemove",(event)=>{
    gsap.to(cursor,{
       
        x:event.x+"px",
        y:event.y+"px",
        // duration:0.2
        // scrub:2
    })
    gsap.to(blurcursor,{
        x:event.x-175+"px",
        y:event.y-175+"px",
        duration:1.5
    })
})

gsap.to(".nav-container",{
   backgroundColor:"#000",
   duration:0.5,
   height:"22vh",
   scrollTrigger:{
    trigger:".nav-container",
    scroller:"body",
    start:"top -25%",
    end:"top -26%",
    scrub:1,
    // markers:true,
    // pin:true
   }
})

h4all.forEach(function(num) {
 num.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"transparent",
        border:"0.1px solid white",
        scrub:2,
        yoyo:true
        
    })
})
 num.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"#95c11e",
        scrub:2,
        yoyo:true
    })
 })
})

 button1.forEach(function(e){
    e.addEventListener("mouseenter",()=>{
        gsap.to(cursor,{
            scale:4,
            backgroundColor:"transparent",
            border:"0.1px solid white",
            scrub:2,
            yoyo:true
        })
    })
    e.addEventListener("mouseleave",()=>{
        gsap.to(cursor,{
            scale:1,
            backgroundColor:"#95c11e",
            scrub:2,
            yoyo:true
        })
 })
})

// button 2 akela tha isliye direct laga diya
button2.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"transparent",
        border:"0.1px solid white",
        scrub:2,
        yoyo:true
    })
})
button2.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"#95c11e",
        scrub:2,
        yoyo:true
    })
})
forward.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"transparent",
        border:"0.1px solid white",
        scrub:2,
        yoyo:true
    })
})
forward.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"#95c11e",
        scrub:2,
        yoyo:true
          })
})
elem1.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"transparent",
        border:"0.1px solid white",
        scrub:2,
        yoyo:true
    })
})
elem1.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"#95c11e",
        scrub:2,
        yoyo:true
    })
})
elem2.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"transparent",
        border:"0.1px solid white",
        scrub:2,
        yoyo:true
    })
})
elem2.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"#95c11e",
        scrub:2,
        yoyo:true
    })
})
elem3.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"transparent",
        border:"0.1px solid white",
        scrub:2,
        yoyo:true
    })
})
elem3.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"#95c11e",
        scrub:2,
        yoyo:true
    })
})

//isme bhi direct laga sakte hai kyuki ek hi hai
tiltheading.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        scale:4,
        backgroundColor:"transparent",
        border:"0.1px solid white",
        scrub:2,
        yoyo:true
    })
})
tiltheading.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        scale:1,
        backgroundColor:"#95c11e",
        scrub:2,
        yoyo:true
    })
})

card.forEach(function(g){
    g.addEventListener("mouseenter",()=>{
        gsap.to(cursor,{
            scale:4,
            backgroundColor:"transparent",
            border:"0.1px solid white",
            scrub:2,
            yoyo:true
        })
    })
    g.addEventListener("mouseleave",()=>{
        gsap.to(cursor,{
            scale:1,
            backgroundColor:"#95c11e",
            scrub:2,
            yoyo:true
        })
 })
})

slide.forEach(function(g){
    g.addEventListener("mouseenter",()=>{
        gsap.to(cursor,{
            scale:4,
            backgroundColor:"transparent",
            border:"0.1px solid white",
            scrub:2,
            yoyo:true
        })
    })
    g.addEventListener("mouseleave",()=>{
        gsap.to(cursor,{
            scale:1,
            backgroundColor:"#95c11e",
            scrub:2,
            yoyo:true
        })
 })
})

gsap.to(".main",{
    backgroundColor:"#000",
    scrollTrigger:{
        trigger:".main",
        scroller:"body",
        start:"top -20%",
        end:"top -70%",
        scrub:1,
        // markers:true
    }
})
VanillaTilt.init(document.querySelectorAll(".card"), {
    max:5,
     reverse:true,
    speeed:200,
    transition:true,
    easing:"cubic-bezier(.03,.98,.52,.99)", 
});

let slide1 = document.querySelector(".slide-p-1");
let slide2 = document.querySelector(".slide-p-2");
let slide3 = document.querySelector(".slide-p-3");

slide1.addEventListener("click",()=>{
     document.querySelector(".slider-img1 img").style.display = "block";
     document.querySelector(".slider-img2 img").style.display = "none";
     document.querySelector(".slider-img3 img").style.display = "none";
     slide1.style.backgroundColor = "#95c11e";
     slide2.style.backgroundColor = "#fff";
     slide3.style.backgroundColor = "#fff";
})   
slide2.addEventListener("click",()=>{
    document.querySelector(".slider-img1 img").style.display = "none";
    document.querySelector(".slider-img2 img").style.display = "block";
    document.querySelector(".slider-img3 img").style.display = "none";
    slide1.style.backgroundColor = "#fff";
    slide2.style.backgroundColor = "#95c11e";
    slide3.style.backgroundColor = "#fff";
})
slide3.addEventListener("click",()=>{
    document.querySelector(".slider-img1 img").style.display = "none";
    document.querySelector(".slider-img2 img").style.display = "none";
    document.querySelector(".slider-img3 img").style.display = "block";
    slide1.style.backgroundColor = "#fff";
    slide2.style.backgroundColor = "#fff";
    slide3.style.backgroundColor = "#95c11e";
})
let inside = document.querySelector(".come-inside")
let img1 = document.querySelector(".im1")
let img2 = document.querySelector(".im2")

gsap.from(".card",{
    // y:100,
    scale:0.8,
    opacity:1,
    duration:1.5,
    stagger:0.1,
    scrollTrigger:{
        trigger:".card",
        scroller:"body",
        start:"top 70%",
        end:"top 40%",
        scrub:3
    }
})


// setTimeout(()=>{ 
// gsap.from(".im1",{
//     y:-40,
//     x:-40,
//     duration:1,
//     scrollTrigger:{
//         trigger:".im1",
//         scroller:"body",
//         start:"top 65%",
//         end:"top 55%",
//         scrub:2
        
//     }
// })
// gsap.from(".im2",{
//     y:40,
//     x:40,
//     duration:1,
//     scrollTrigger:{
//         trigger:".im1",
//         scroller:"body",
//         start:"top 65%",
//         end:"top 55%",
//         scrub:2
        
//     }
// })
// document.querySelector(".slidep1").style.display = "none";
// document.querySelector(".slidep2").style.display = "block";
// document.querySelector(".slidep3").style.display = "none";
// document.querySelector(".slidep4").style.display = "none";
// },2000)

// setTimeout(()=>{ 
// gsap.from(".im1",{
//     y:-30,
//     x:-30,
//     duration:1,
//     scrollTrigger:{
//         trigger:".im1",
//         scroller:"body",
//         start:"top 65%",
//         end:"top 55%",
//         scrub:2
        
//     }
// })
// gsap.from(".im2",{
//     y:30,
//     x:30,
//     duration:1.5,
//     scrollTrigger:{
//         trigger:".im1",
//         scroller:"body",
//         start:"top 65%",
//         end:"top 55%",
//         scrub:2
        
//     }
// })
// document.querySelector(".slidep1").style.display = "none";
// document.querySelector(".slidep2").style.display = "none";
// document.querySelector(".slidep3").style.display = "block";
// document.querySelector(".slidep4").style.display = "none";
// },4000)

// setTimeout(()=>{ 
// gsap.from(".im1",{
//     y:-30,
//     x:-30,
//     duration:1,
//     scrollTrigger:{
//         trigger:".im1",
//         scroller:"body",
//         start:"top 65%",
//         end:"top 55%",
//         scrub:2
        
//     }
// })
// gsap.from(".im2",{
//     y:30,
//     x:30,
//     duration:1,
//     scrollTrigger:{
//         trigger:".im1",
//         scroller:"body",
//         start:"top 65%",
//         end:"top 55%",
//         scrub:2
        
//     }
// })
// document.querySelector(".slidep1").style.display = "none";
// document.querySelector(".slidep2").style.display = "none";
// document.querySelector(".slidep3").style.display = "none";
// document.querySelector(".slidep4").style.display = "block";
// },6000)

gsap.from(".page4 h1",{
    y:50,
    duration:1,
    scrollTrigger:{
        trigger:".page4 h1",
        scroller:"body",
        start:"top 95%",
        end:"top 80%",
        // markers:true,
        scrub:2
    }
})