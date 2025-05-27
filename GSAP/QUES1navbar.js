let tl = gsap.timeline();
//timeline use kiya hai hai to jis order me property likhate jayenge usi order me randering hogi
tl.from("h2",{
    y:-30,
    duration:1,
    opacity:0
})
tl.from("h3",{
    y:-30,
    duration:0.5,
    opacity:0,
    stagger:0.3
})
tl.from("h1",{
    x:-20,
    opacity:0,
    scale:0.4,
    duration:1
})