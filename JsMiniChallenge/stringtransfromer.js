let form =document.querySelector("form")
let head1=document.querySelector(".heading1")
let head2=document.querySelector(".heading2")
let head3=document.querySelector(".heading3")
let head4=document.querySelector(".heading4")
let head5=document.querySelector(".heading5")
let head6=document.querySelector(".heading6")
let head7=document.querySelector(".heading7")


function capatalizeword(str){
    let firstletter= str[0].toUpperCase();
    return firstletter+str.split(1,str.length)
}

//camelcase
const camelcase = (e)=>{
 let strinng =   e.toLowerCase();//sabko pahle lower case me kar do jisse kabhi capital letter beech me aaye to wo bhi lower ho jaye
 let arr = strinng.split(' ');  
 let modifyarr = arr.map((str,i)=>{  //str show element means string and i show its index
    if(i==0) return str;
    return capatalizeword(str);
 })
 let finalarr = modifyarr.join('');//if we use join() then [,] dash bhi har word ke sath aayega so use like this join('')
 head3.innerText=finalarr;
}

//pascalcase
const Pascalcase = (e)=>{
 let strinng =   e.toLowerCase();//sabko pahle lower case me kar do jisse kabhi capital letter beech me aaye to wo bhi lower ho jaye
 let arr = strinng.split(' ');  
 let modifyarr = arr.map((str,i)=>{  //str show element means string and i show its index
    
    return capatalizeword(str);
 })
 let finalarr = modifyarr.join('');//if we use join() then [,] dash bhi har word ke sath aayega so use like this join('')
 head4.innerText=finalarr;
}

//Snakecase
const Snakecase = (e)=>{
 let strinng =   e.toLowerCase();//sabko pahle lower case me kar do jisse kabhi capital letter beech me aaye to wo bhi lower ho jaye
 let arr = strinng.split(' ');  
 
 let finalarr = arr.join('_');//if we use join() then [,] dash bhi har word ke sath aayega so use like this join('')
 head5.innerText=finalarr;
}

//kebabcase
const Kebabcase = (e)=>{
 let strinng =   e.toLowerCase();//sabko pahle lower case me kar do jisse kabhi capital letter beech me aaye to wo bhi lower ho jaye
 let arr = strinng.split(' ');  
 
 let finalarr = arr.join('-');//if we use join() then [,] dash bhi har word ke sath aayega so use like this join('')
 head6.innerText=finalarr;
}

//
const Kebabcase = (e)=>{
 let strinng =   e.toLowerCase();//sabko pahle lower case me kar do jisse kabhi capital letter beech me aaye to wo bhi lower ho jaye
 let arr = strinng.split(' ');  
 
 let finalarr = arr.join('-');//if we use join() then [,] dash bhi har word ke sath aayega so use like this join('')
 head6.innerText=finalarr;
}

form.addEventListener('input',(e)=>{
    let text=e.target.value;
    head1.innerText = text.toLowerCase()
    head2.innerText = text.toUpperCase()
  
    camelcase(e.target.value);
    Pascalcase(e.target.value);
    Snakecase(e.target.value);
    Kebabcase(e.target.value);
})
//Note;
//1.By .split() method of string we convert string into array by splitting the words
//2.Join()->This is join default separator ->in this each array are join by comma(,)
//       like this->const arr = [1, 2, 3];
//        console.log(arr.join());  // Output: "1,2,3"
//3.join('')->This is join empty separator -> in this array are join with no comma  and no gap 
//      const arr = [1, 2, 3];
//       console.log(arr.join(''));  // Output: "123"
//4.join(' ')->This is join single space separator ->In which array are join with sinngle space->Joins all elements of an array into a string, with a space between each element.
//         const arr = ["I", "love", "coding"];
//         console.log(arr.join(' '));//"I love coding"


