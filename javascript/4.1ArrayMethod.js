//Array Method

// let arr = [10, 20, 30, 40, 50];
// let nums = [1, 2, 3, 4, 5];
// let nested = [1, [2, 3], [4, 5]];


// 📘 JavaScript Array Methods - Full Table with Output

// Method            	Description	Code.                  Example.                     	Output

// push()            	Add at end.                 	   arr.push(60).                     [10, 20, 30, 40, 50, 60]
// pop()            	Remove from end	.                  arr.pop().                     	[10, 20, 30, 40, 50]
// unshift().            Add at beginning.                 arr.unshift(5).                   [5, 10, 20, 30, 40, 50]
// shift()            	Remove from beginning.             arr.shift().                      [10, 20, 30, 40, 50]
// splice()            	Add/remove from index.             arr.splice(2, 1, 99).              [10, 20, 99, 40, 50]
// slice()            	Extract portion.                   arr.slice(1, 4).                   [20, 99, 40] (new array)
// concat()            	Merge arrays.                 	   arr.concat([60, 70]).              [10, 20, 99, 40, 50, 60, 70]
// indexOf()            First index of value.              arr.indexOf(40).                    3
// lastIndexOf()        Last index of value.               [1,2,3,2,1].lastIndexOf(2).      	3
// includes()           Check if value exists.              arr.includes(99).                	true
// find()            	First element matching condition.   nums.find(x => x > 3).            	4
// findIndex()          Index of first match.               nums.findIndex(x => x > 3).         3
// map()            	Create new array by modifying elements. nums.map(x => x * 2).           [2, 4, 6, 8, 10]
// filter()            	Filter values based on condition.   nums.filter(x => x % 2 === 0).      [2, 4]
// reduce()            	Reduce to single value.             nums.reduce((a, b) => a + b).         15
// forEach()            Loop through array.                 nums.forEach(x => console.log(x)). 	(logs each value)
// some()            	At least one matches.               nums.some(x => x > 4).               	true
// every()            	All must match condition.           nums.every(x => x > 0).                 true
// sort()            	Sort elements (string default).     nums.sort((a, b) => b - a).             [5, 4, 3, 2, 1]
// reverse()            Reverse array.                   	nums.reverse().                     	[5, 4, 3, 2, 1]
// join()            	Join into string.                 	nums.join("-").                     	"5-4-3-2-1"
// toString()           Convert to string.                 	nums.toString().                     	"5,4,3,2,1"
// fill()            	Fill with a value.                 	nums.fill(0, 1, 3).                    [5, 0, 0, 2, 1]
// flat()            	Flatten one level.                 	nested.flat().                     	   [1, 2, 3, 4, 5]
// flatMap()            Map and flatten.                 	nums.flatMap(x => [x, x * 2]).           [5, 10, 0, 0, 0, 0, 2, 4, 1, 2]
// copyWithin()         Copy part within array.             [1,2,3,4,5].copyWithin(0, 3).           [4, 5, 3, 4, 5]
// Array.isArray()      Check if variable is array.         Array.isArray(arr).                      true
// Array.from()         Create array from iterable.         Array.from("abc").                     	['a', 'b', 'c']
// Array.of()           Create array from args.             Array.of(1, 2, 3).                     	[1, 2, 3]



//1.Map()-Used when you want to modify each element in an array and return a new array.
let numbeers = [1, 2, 3, 4];
let doubled = numbeers.map((num) => {
   return num * 2;
});
console.log(numbeers);//[1,2,3,4]
console.log(doubled); 
// Output: [2, 4, 6, 8]

//2.filter()-Returns a new array with elements that pass a condition.
let ages = [15, 22, 30, 17, 25];
let adults = ages.filter((age) =>{
   return age >= 18;
});

console.log(adults); 
// Output: [22, 30, 25]

//3.reduce() → Reduces an Array to a Single Value
let nuumbers = [1, 2, 3, 4];
let sum = nuumbers.reduce((prev, curr) =>{
   return  prev + curr;
});
//prev means previous means 1
//current means 2 then 1+2=3 then 3 make previous and current shift from 2 to 3 then prev+curr(3+3)=6 then 6 make prev and current shift from 3 to 4 then prev+curr(6+4)=10 is answer
console.log(sum); 
// Output: 10

//2nd exaple of reduce
let nomber=[2,4,7,9];
let greater = nomber.reduce((prev,curr)=>{
    if(prev>curr) return prev;
    else return curr;
})
console.log(greater);

//4.Join()->we join tthe array with the help of join and make it on one line
   //a.Join()->This is join default separator ->in this each array are join by comma(,)
        const arr = [1, 2, 3];
        console.log(arr.join());  // Output: "1,2,3"
   //b.join('')->This is join empty separator -> in this array are join with no comma  and no gap 
        const arr1 = [1, 2, 3];
        console.log(arr1.join(''));  // Output: "123"
   //c.join(' ')->This is join single space separator ->In which array are join with sinngle space->Joins all elements of an array into a string, with a space between each element.
        const arr2 = ["I", "love", "coding"];
        console.log(arr2.join(' '));//"I love coding"

const valueforall=[2,4,3,5,3,2];
const containstr = ['Nitish','Fantu','Shiva','Bhaiya']

//5.pop()->ut remove element from last in array
console.log(valueforall.pop());

//6,foreach()
let numbers = [10,20,30,40];
numbers.forEach(function(num) {
    console.log(num);
});//Output-10 20 30 40


//using arrow function
let names = ["Nitish", "Aman", "Reena"];

names.forEach(name => console.log("Hello, " + name));//Output-Hello, Nitish ,Hello, Aman ,Hello, Reena

//7.for_of
let num = [1,2,3,4]
let name="Nitish";
for(const numberr of num){
//or ->for(numberr of num){
   console.log(numberr);//1,2,3,4
}
for(const letter of name){
   console.log(letter);//Nitish
}

//for_in->use for object
const person = {
   firstname:"Nitu",
   age:20,
   color:"white",
   lastname:"gupta"
}
for(const key in person){
   console.log(key);//firstname age color lastname
}
for(const key in person){
   console.log(person[key]);//Nitu 20 white gupta
}
//or by for_of
const personkey = Object.keys(person);
for(const key of personkey){
   console.log(person[key]);// Nitu 20 white gupta
}

//some & Every
//1. some()
//Checks if at least one element passes the test.
//Returns true if any element satisfies the condition, otherwise false.
const evenno = [0,2,4,5,6,8];
let result = evenno.some((num)=>{
   return (num%2==1)
})
console.log(result);//true
 
//2. every()
//Checks if all elements pass the test.
//Returns true only if every element satisfies the condition.
let nums = [2, 4, 6, 8];

let allEven = nums.every((num)=> {
   num % 2 === 0
})
console.log(allEven); // true
