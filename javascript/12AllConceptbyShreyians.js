//1.-js me kuch bho likho wo mainly do prakar me kisi ek prakar ko belong karti hai
//a.Falsy value hongi = 0 , null , undefined , NaN(not a no.) , false , document.all
//b.baaki bachi hui saari value truthy

//ex of truthy
if(7){ // yaha falsy waali koi value nhi hai to truthy hoga to if condition chalegi na ki else
    console.log("hey");
}
else{
    console.log("hello");
}
//ex of falsy
if(0){ // yaha falsy waali  value  hai to falsy hoga to else condition chalegi na ki if
    console.log("hey");
}
else{
    console.log("hello");
}

//2.first class function
//js me ek concept hai ki jiska matlab aap fnc ko use kar sakte ho as a value
// var a = function(){console.log("djd");}

function abcd(a){
  a();
}
abcd(function(){console.log("hey");})

//3.Reference copy of array- means agar array ki copy me kuch change karenge to main array me uska effect nhi hoga by(...arrayname)
let arr1 = [1, 2, 3];
let arr2 = [...arr1]; // Creates a shallow copy

arr2[0] = 99;

console.log(arr1); // Output: [1, 2, 3]
console.log(arr2); // Output: [99, 2, 3]

//4.Event.target - It give all the information about element what we clicked through eventlistener
//ex.
//pbtm contain many bubble
document.getElementById("pbtm").addEventListener("click", function(event) {
    console.log(event.target);  // if we clicck in any bubble then it give all information about  this bubble
    console.log(event.target.innerText);  //it give information only text inside the bubble
});
