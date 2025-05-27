//How to make
//1.Har baar ek div banao
//2.div ko absolute banao ek width and height do overflow hidden karo
//3.aur div ke andar image banao aur uss image ko neehe push karo
//image ko animated way me upar laao

//What we use for this project
//a.we use Throttlefunction in this project which means "Mouse jitni baar chal raha hai chale bas execution kam baar ho"
//b.we use how to add any tag like div,img,h1,p by "document.createElement("div");"
//c.we use how to add class by "div.classList("imagediv");"
//d.we use how to add attribute in tags like image,a, by "img.setAttribute("src","imagelink or location");"

//Lets Begin.....

document.querySelector(".center").addEventListener("mousemove",throttlefunction((dets)=>{
   console.log("ddd");
}));