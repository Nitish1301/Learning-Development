let initialpath="M 10 130 Q 650 130 1280 130";
let finalpath="M 10 130 Q 650 130 1280 130";

let string = document.querySelector(".string");
string.addEventListener("mousemove",function(event){    //event(random value) give information about mouse event
 initialpath = `M 10 130 Q 650 ${event.y} 1280 130` //event.y give information about change of y(vertical) distance

 gsap.to("svg path",{
    attr: {d:initialpath},
    duration:0.3,
    ease: "power3.out"  //it taken from gsap easing website [BEST]
  

 })
});
string.addEventListener("mouseleave",function(){//dets give information about mouse event

 gsap.to("svg path",{
    attr: {d:finalpath},
   //  duration:0.5
   ease: "elastic.out(1.2,0.3)",  //it taken from gsap easing website
 })
});