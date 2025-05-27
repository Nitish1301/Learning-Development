// variable are:
// 1. let: variable cant be redeclared but can be updated
// 1. const: variable cant be redeclared or updated

let age=25;
age=35;
console.log(age);//35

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
// for checking which type of dataype
console.log(typeof(name));//string

//boolean
let isfollow=true;
// for checking which type of dataype
console.log(typeof(isfollow));//boolean

//undefined
let x;
// for checking which type of dataype
console.log(typeof(x));//undefined

//null
let y=null;
// for checking which type of dataype
console.log(typeof(y));//object

let ddn={
    fullname:"dwdhje",
}
console.log(ddn.fullname);

//object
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
