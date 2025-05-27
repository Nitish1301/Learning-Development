var rect = document.querySelector(".center");

rect.addEventListener("mousemove",(detail)=>{
 var rectlocation = rect.getBoundingClientRect();
 var insiderect = detail.clientX-rectlocation.x; 
 if(insiderect<rectlocation.width/2){
     var redcolor = gsap.utils.mapRange(0,rectlocation.width/2,255,0,insiderect); //0 and 255  are color intensity the last valuse of color intensity are 255
     gsap.to(rect,{
        backgroundColor:`rgb(${redcolor},0,0)`
     });
 }else{
    var bluecolor = gsap.utils.mapRange(rectlocation.width/2,rectlocation.width,0,255,insiderect);
     gsap.to(rect,{
        backgroundColor:`rgb(0,0,${bluecolor})`
     });
 }
})
rect.addEventListener("mouseleave",(detail)=>{
  gsap.to(rect,{
    backgroundColor:"white"
  })
});
//maprange ka cocept bas samjhana hai

// mapRange(inMin, inMax, outMin, outMax, valueToMap)
// inMin : Number - The lower bound of the initial range to map from
// inMax : Number - The upper bound of the initial range to map from
// outMin : Number - The lower bound of the range to map to
// outMax : Number - The upper bound of the range to map to
// valueToMap : Number - The value that should be mapped (typically it's between inMin and inMax).