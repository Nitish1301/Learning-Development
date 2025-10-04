let inputbox = document.querySelector('input')
let previousvalue='';//we gave one word empty because it show undefined in first time rendering when value and previousvalue ki length are 1 thi
inputbox.addEventListener('input',(e)=>{
    let value=e.target.value;
//  console.log(previousvalue,value);
if(value.length===3 && previousvalue.length<value.length){
  inputbox.value=`+(${value}) - `;
}
else if(value.length===8 && previousvalue.length>value.length){
    inputbox.value=value.substring(2,5);

}
else{
 inputbox.value=value;
   
}
 
previousvalue=e.target.value;
})
//Noteqq
//1.we doesn't change input box value by inputbox.innertext instead of this we use inputbox.value it use for changing any input inside value
//2.if we use input type number then we not give it value in string it accept only number so we didnt add + sign () bracket sign .That's why i give input type number
//3.two problem arise->1(Problem)-> when i reverse back and it hit length 3 then it automatically made in "+(valu) - " in this form on return back
         //a.So for solving this problem we take one variable previousvalue and store the e.target.value but 1 word kam real wali value se. Matlab real e.target.value ke andar 6 word ho {ex->"Nitish"} to previousvalue me 5 hi word hone chaiye {ex->" Nitis"}
        //b.isse ye hoga ham condition me likh denge jab {valu.length===3 && previousvalue<value.length) tabhi kaam kare isse ye hoga jab ham likhenge to ye condition valid hogi lekin jab ham value ko box se delete karenge to previousvalue hamesha value.length se badi hogi
//4.2nd(Problem)->when i hit the length 5 on delete then it on the same format{+()-} that i made but in real when i hit length 5 it reverse back to simple fromat means only number show not +&{} sign
          //How it solve->