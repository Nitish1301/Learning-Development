//Array

//Create a array
let fruits = ["Apple", "Banana", "Mango"];

//Accessing element
console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana
console.log(fruits.length); // 3

//Modify an array
fruits[1] = "Orange"; // Replaces "Banana" with "Orange"
console.log(fruits); // ["Apple", "Orange", "Mango"]

//Array Method

//1. Adding and Removing Elements
//a.Push (add to end) & Pop (remove from end)
fruits.push("Grapes"); // Adds Grapes at the end
console.log(fruits); // ["Apple", "Orange", "Mango", "Grapes"]

fruits.pop(); // Removes last element
console.log(fruits); // ["Apple", "Orange", "Mango"]

//b.Unshift (add to start) & Shift (remove from start)
fruits.unshift("Pineapple"); // Adds Pineapple at start
console.log(fruits); // ["Pineapple", "Apple", "Orange", "Mango"]

fruits.shift(); // Removes first element
console.log(fruits); // ["Apple", "Orange", "Mango"]

//2.Merging & Slicing
//a.Concat (Merging Arrays)
let vegetables = ["Carrot", "Potato"];
let food = fruits.concat(vegetables);
console.log(food); // ["Apple", "Orange", "Mango", "Carrot", "Potato"]

//b.Slice (Extract part of an array)
let citrus = fruits.slice(0, 2); // Extracts index 0 to 1
console.log(citrus); // ["Apple", "Orange"]

//3.Removing and Replacing Elements
//a.Splice (add,remove,replace)
//splice(): change original array (add,remove,replace)

fruits.splice(1, 1,"Peach"); // Replaces "Orange" at index 1 with "Peach"
console.log(fruits); // ["Apple", "Peach", "Mango"]

//add element
fruits.splice(1,0,"potato");
console.log(fruits); //[ 'Apple', 'potato', 'Peach', 'Mango' ]

//delete element
fruits.splice(3,1);
console.log(fruits); //[ 'Apple', 'potato', 'Peach' ]

//replace element
fruits.splice(2, 1,"Mango");
console.log(fruits);//[ 'Apple', 'potato', 'mango' ]