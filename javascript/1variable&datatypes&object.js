// variable are:
// 1. let: variable cant be redeclared but can be updated
// 1. const: variable cant be redeclared or updated


let age=25;
age=35;
console.log(age);//35

let username = 'nittu';
let userIntro = 'Hi I am '+ username;
console.log(userIntro);
//Shortcut->for console.log()->type clg;

const agge=25; //yaha ab agge dubara nhi declare or update kar sakte
// agge=35; const me dubara nhi likh sakte
//const a; show error compulsory to declare value of a
console.log(agge);

//datatypes in js
//number , string ,boolean ,undefined , null 

//no. datatype
let aage = 24; //24 are no. so it is number datatype
// console.log(aage);//print
// for checking which type of dataype
console.log(typeof(aage));//number

//string
let name="nitish";
//or in single quote
let namee='nitish';
//or by using backtick (``) we write multiple line string
let namu = `dnjns
scnknkdsnkcnkm
`;

//for converting string to number then use parseInt('jrrfd')
let str = '123Nittu'
console.log(typeof(str));   //string
let number = parseInt(str);
console.log(number);     //123 ->aur piche ke alphabet hat jaate hai
console.log(typeof(number));   //number

//Note -> if i want to use single oe double quote inside string so if i use single quote inside then use double quote outside same as for double
let info = "this is very W'll be the same";
let infor = 'this is very W"ll be the same';
// for checking which type of dataype
console.log(typeof(name));//string

//boolean(true=1 & false=0)
let isfollow=true;
// for checking which type of dataype
console.log(typeof(isfollow));//boolean

//undefined
let x;
//yaha a defined nahi hai (matal a to declare hai par uske andar koi value nahi hai) so output is undefined
// for checking which type of dataype
console.log(typeof(x));//undefined

//null
let y=null;
//null ek aisa datatype hai jisme ham khud se null daal sakte hai jab hamare pass a ki value na ho to
// for checking which type of dataype
console.log(typeof(y));//object

let ddn={
    fullname:"dwdhje",
}
console.log(ddn.fullname);

//object
//blank object-> let info = {}
let student ={
    fullname:"nitish gupta",
    age:18,
    cgpa:8.4,
    rollno:29,
}
console.log(student.age);//18
console.log(student);

//another example related to instagram profile

const profile ={
    username:"gnitish139",
    isfollow:false,
    followers:123,
    following:238,
}
console.log(profile);
console.log(typeof profile);//object
console.log(typeof profile.username);//string

//Note->
//1.NaN shows invalid no.
//2.Shortcut button for console.log() ->clg
//3.Camelcase for defining variable(in camel case new word starting with capital letter) -> [userIntro]->userintro is variable name
//in javascript we mostly use camelcase

//4.In Snakecase new word is define by (_) this ->user_intro