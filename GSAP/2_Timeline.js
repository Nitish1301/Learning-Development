//Timeline ->Instead of playing animations one by one manually, you can add multiple animations to a timeline, and GSAP will play them in order. You can also control the entire sequence (pause, play, reverse, etc.).
let tl = gsap.timeline();

tl.to(".box1", { 
    x:1000,
    duration:2,
    delay:1,
    rotate:360
    }) 
  tl.to(".box2",{
    x:1000,
    duration:2,
   
    rotate:360
     }) 
  tl.to(".box3",{
    x:1000,
    duration:2,
 
    rotate:360
   });
