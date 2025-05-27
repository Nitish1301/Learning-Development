//QUES- Take a number n as input from the user. Create an arrray of number from 1 to n.use the reduce method to calculate sum of all number in array.use the reduce method to calculate product of all number in array.
// let number = prompt("Enter a number");
let arr=[];
for(let i=0;i<4;i++){
    arr[i]=i+1;
};
let sumofarr = arr.reduce((prev,curr)=>{
          return prev+curr;
});
console.log(sumofarr);//10
let prodofarr = arr.reduce((prev,curr)=>{
          return prev*curr;
});
console.log(prodofarr);//24