//QUES-for a given array with marks of student [85,97,44,37,76,60].find the average marks of class.
let marks = [85,97,44,37,76,60];
let sum=0;
for(let i=0;i<marks.length;i++){
    sum+=marks[i];
}
let avgmarks = (sum/marks.length);
console.log(avgmarks);