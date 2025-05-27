//To -> To use for animation start from starting point and end in ending point
//from -> from use for animation start from ending point and end in starting point
//from -> from use hota hai animation ke badd apni jagah me waps laane ke liye
gsap.to(".box1",{
    x:1000,
    duration:2,
    delay:1,
    rotate:360,
    backgroundColor:"pink",
    borderRadius:"50%",
    scale:0.7,
    //Repeat property -> It is used for repeat animation
    //use -1 for infinite time repeating(repeat:-1)
    repeat:1,
    //(IMP)use yoyo  property for comeback animation
    yoyo:true
})
gsap.from(".box2",{
    x:1000,
    duration:2,
    delay:1,
    rotate:260
})
//yaha h1 white to red hoga 
// gsap.to("h1",{
//     color:"red",
//     duration:2,
//     delay:1
// })

//yaha h1 apni original state me aayega wapas means red to white hoga
gsap.from("h1",{
    // color:"red",
    opacity:0,
    y:20,
    duration:2,
    delay:1,
    //(IMP)use stagger for separte animation when lot of same tag like 3 h1 to pehle 1st animmaion ho fir 2nd fir 3rd
    // stagger:1
    // stagger:0.5// for fast means 0.5 second lega dusra dikhane me
    //start from last means pahle 3 fir 2 fir 1
    stagger:-1
})