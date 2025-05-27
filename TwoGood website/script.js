// const { start } = require("repl")
// const scroll = new LocomotiveScroll({
//     el: document.querySelector('.main'),
//     smooth: true
// });

let img1 = document.querySelector(".img-container img")
gsap.to(img1,{
    y:100,
    duration:1,
    ease:"none",
    scrollTrigger:{
        trigger:img1,
        scroller:"body",
        start:"top 45%",
        end:"top 4%",
        // markers:true,
        scrub:true
    }

})
gsap.to(".content-section1",{
     y:-50,
    opacity:1,
    duration:1,
    // stagger:0.6,
    scrollTrigger:{
        scroller:"body",
        trigger:".content-section1",
        start:"top 75%",
        end:"top 50%",
        scrub:true,
        // markers:true
    }
})
gsap.to(".nav-section2_1",{
     y:30,
    opacity:0,
    duration:1,
    // stagger:0.6,
    scrollTrigger:{
        scroller:"body",
        trigger:".nav-section2_1 ",
        start:"top -5%",
        end:"top 0%",
        scrub:true,
        // markers:true
    }
})
gsap.from(".page1 h1",{
    y:100,
    opacity:0,
    duration:1.5,
    stagger:0.5
})
gsap.from(".img-container",{
    scale:0.8,
    opacity:0,
    delay:0.6,
    duration:1.2
})
gsap.to(".card-container",{
    y:70,
    duration:2,
    scrollTrigger:{
        trigger:".card-container",
        scroller:"body",
        start:"top 60%",
        end:"top 5%",
        scrub:2,
        // markers:true
    }
})
gsap.to(".up-card",{
    y:250,
    duration:2,
    // delay:1,
    scrollTrigger:{
        trigger:".up-card",
        scroller:"body",
        start:"top 85%",
        end:"top -40%",
        scrub:3,
        // markers:true
    }
})