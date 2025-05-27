//QUES-We are given array of marks of student. Filter out of the marks of student that scored 90+.
let marksofstudent = [87,91,93,76,99,89,90];
let marksgreater90 = marksofstudent.filter(num =>{
   return num > 90;
});
console.log(marksgreater90);

