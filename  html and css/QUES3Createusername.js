//QUES-Prompt the user to enter their full name. Generate a username for them based on the input start username with @,followed by their fullname and ended with the fullname length.
//eg- username is "Nitish"= "@Nitish6"

let fullname = prompt("Enter your name");

let username = `@${fullname}${fullname.length}`;
console.log(username);
