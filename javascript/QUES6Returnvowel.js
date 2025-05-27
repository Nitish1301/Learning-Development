//QUES-Create a function using "function" keyword that take a string as a argument and return the number of vowel in string
let count=0;
const Vowelno = (str)=>{
    for(let i=0;i<str.length;i++){
        if(str[i]=="a" || str[i]=="e" ||str[i]=="i" ||str[i]=="o" ||str[i]=="u"){
            count++;
        }
    }
    return count;
}
console.log(Vowelno("nitish gupta"));



