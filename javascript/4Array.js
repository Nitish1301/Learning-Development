//Array

//Create a array
let fruits = ["Apple", "Banana", "Mango"];
let fruitts = ["Apple", "Banana", "Mango", ['Kiwi','Grapes']];  //Multidimensional array
let fruitss = ["Apple", "Banana", "Mango",{0:'Apple',1:'Banana',2:'Mango'}]; //we also make object inside array

//Accessing element
console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana
console.log(fruits.length); // 3
console.log(fruitss[3]); // { '0': 'Apple', '1': 'Banana', '2': 'Mango' }

//Modify an array
fruits[1] = "Orange"; // Replaces "Banana" with "Orange"
console.log(fruits); // ["Apple", "Orange", "Mango"]

//if i want to add element at array at last index
fruits[fruits.length]='Grapes';
console.log(fruits);
//or
fruits.push('Grapes')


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
let foood = vegetables.concat(fruits);
console.log(food); // ["Apple", "Orange", "Mango", "Carrot", "Potato"]
console.log(foood); // ["Carrot", "Potato","Apple", "Orange", "Mango",]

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
//sort->it sort stirinng in alphabetical order
fruits.sort();
console.log(fruits);//[ 'Apple', 'Grapes', 'Grapes', 'Mango', 'potato' ]

//index of->used to find the index of any element in array
console.log(fruits.indexOf('Apple'));//0
console.log(fruits.indexOf('Grapes'));//1

//includes-> it tell the presence of element in array if present it give true else false
console.log(fruits.includes('Apple'));//true
console.log(fruits.includes('Nitish'));//false

//reverse()->it reverses the array
console.log(fruits.reverse());//[ 'potato', 'Mango', 'Grapes', 'Grapes', 'Apple' ]
