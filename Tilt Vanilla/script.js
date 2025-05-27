VanillaTilt.init(document.querySelectorAll(".tilt-container"), {
    max:8,
     reverse:true,
    speeed:200,
    transition:true,
    easing:"cubic-bezier(.03,.98,.52,.99)", 
});
//Definition-> VanillaTilt.js is a lightweight JavaScript library that adds an interactive 3D tilt effect to any HTML element, based on the mouse position. It can simulate depth, glare, and perspective with zero dependencies.

//1. reverse:                false,  // reverse the tilt direction
//2.     max:                    35,     // max tilt rotation (degrees)
//3.     startX:                 0,      // the starting tilt on the X axis, in degrees.
//4.     startY:                 0,      // the starting tilt on the Y axis, in degrees.
//5.     perspective:            1000,   // Transform perspective, the lower the more extreme the tilt gets.
//6.     scale:                  1,      // 2 = 200%, 1.5 = 150%, etc..
//7.     speed:                  300,    // Speed of the enter/exit transition
//8.     transition:             true,   // Set a transition on enter/exit.
//9.     axis:                   null,   // What axis should be enabled. Can be "x" or "y"
//10.     reset:                  true,   // If the tilt effect has to be reset on exit.
//11.     "reset-to-start":       true,   // Whether the exit reset will go to [0,0] (default) or [startX, startY]
//12.     easing:                 "cubic-bezier(.03,.98,.52,.99)",    // Easing on enter/exit.
//13.    glare:                  false,  // if it should have a "glare" effect
//14.     "max-glare":            1,      // the maximum "glare" opacity (1 = 100%, 0.5 = 50%)
//15.     "glare-prerender":      false,  // false = VanillaTilt creates the glare elements for you, otherwise
//16.                                     // you need to add .js-tilt-glare>.js-tilt-glare-inner by yourself
//17.     "mouse-event-element":  null,   // css-selector or link to HTML-element what will be listen mouse events
//18.     gyroscope:              true,   // Boolean to enable/disable device orientation detection,
//19.    gyroscopeMinAngleX:     -45,    // This is the bottom limit of the device angle on X axis, meaning that a device rotated at this angle would tilt the element as if the mouse was on the left border of the element;
//20.     gyroscopeMaxAngleX:     45,     // This is the top limit of the device angle on X axis, meaning that a device rotated at this angle would tilt the element as if the mouse was on the right border of the element;
//21.     gyroscopeMinAngleY:     -45,    // This is the bottom limit of the device angle on Y axis, meaning that a device rotated at this angle would tilt the element as if the mouse was on the top border of the element;
//22.     gyroscopeMaxAngleY:     45,     // This is the top limit of the device angle on Y axis, meaning that a device rotated at this angle would tilt the element as if the mouse was on the bottom border of the element;