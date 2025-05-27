//ScrollTrigger ->The ScrollTrigger plugin in GSAP (GreenSock Animation Platform) allows you to trigger animations based on the user's scroll position. It helps create smooth scroll-based animations and interactions.

gsap.from(".page2 .box2", {
   x: 500,
   scale:0,//from laga hai matlab travel from 0 to 1
   opacity:0,
   duration: 2,
   rotate:720,
   scrollTrigger: {
    trigger: ".page2 .box2",  // Element that triggers animation
    scroller:"body",            //in most of cases scroller are body
    start: "top 60%",          // When the top of .box reaches 80% of the viewport
    end: "top 30%",            // When the top of .box reaches 30% of the viewport
    // scrub: true,               // Smooth scrolling effect(scrub me 1 to 5 no. bhi de sakte hai )
    scrub:3,                  //jaise jaise value badhayenge to smooth hota jayega
    markers: true,             // Show start & end markers (for debugging)
    pin:true                   // pin the element in place
  }
})
// gsap.from(".page2 h1",{
//   opacity:0,
//   duration:2,
//   x:-500,
//   scrollTrigger:{
//     trigger:".page2 h1",
//     scroller:"body",
//     markers:true,
//     start:"top 70%",
//     end: "top 30%",  
//     scrub:3 
//   }
// })
