//connect with index9 html file
//QUES1-You are creating a website for your college.Create a class user with 2 properties , name & email. It also has a method alled viewdata() that allow user to see website data.
class user{
    constructor(name,email){
        this.name = name;
        this.email = email;
    }
    viewdata(){
        console.log(this.name + this.email);
    }
}
let student1 = new user("Nitish","gnitish139fb");
let student2 = new user("Sourabh","gsourabh139fb");
console.log(student1.viewdata());
console.log(student2.viewdata());

//QUES-2->Create a new class called admin which inherit from user.Add a new method called editdata to admin that allow it to edit website data.
class admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editdata(){
        data = "some new data";
    }
}
let admin1 = new admin("admin","admin139@gmail");