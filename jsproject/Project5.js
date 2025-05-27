let rect = document.querySelector(".center");
let main = document.querySelector(".main");
let aboutmain = main.getBoundingClientRect();
main.addEventListener("mousemove",(detail)=>{
    let xval = gsap.utils.mapRange(0,window.innerWidth,100+rect.getBoundingClientRect().width/2,window.innerWidth-(rect.getBoundingClientRect().width/2)-100,detail.clientX);
     gsap.to(rect,{
        left:xval
    }) 
})
//main isme map range hai wahi samjhana hai
//MAPRANGE
// mapRange(inMin, inMax, outMin, outMax, valueToMap)
// inMin : Number - The lower bound of the initial range to map from
// inMax : Number - The upper bound of the initial range to map from
// outMin : Number - The lower bound of the range to map to
// outMax : Number - The upper bound of the range to map to
// valueToMap : Number - The value that should be mapped (typically it's between inMin and inMax).