//connect with index8 html file
//Object
//Copy me acche se notes hai
let person = {
    name: "Nitish",
    age: 20,
    greet:()=> {
        console.log("Hello, my name is " + this.name);//this refer to object until it incorrect
    }
};
person.greet(); // Output: Hello, my name is Nitish

//Create Object by using Constructor
let car = new Object();
car.brand = "Tesla";
car.model = "Model S";
car.display = function() {
    console.log(this.brand + " " + this.model);
};
car.display(); // Output: Tesla Model S

//Prototype(__proto__)->In JavaScript, you can use __proto__ to link two objects,
let perrson = {
    greet: function() {
        return `Hello, I am ${this.name}`;
    }
};
let user = {
    name: "Nitish"
};

// Linking `user` to `person` using __proto__
user.__proto__ = perrson;
console.log(user.greet()); // Output: Hello, I am Nitish

//Classes in js
class Animal {
    constructor(name, sound) {
        this.name = name;
        this.sound = sound;
    }
    
    makeSound() {
        console.log(this.name + " makes " + this.sound + " sound.");
    }
}

//object of class
let dog = new Animal("Dog", "bark");//new word use for accessing class
dog.makeSound(); // Output: Dog makes bark sound.

//Inheritance in class
class peerson {
    eat(){
        console.log("eat");
    }

    sleep(){
        console.log("sleep");
    }
}
//how declare inheritance
class Engineer extends peerson{
    work(){
        console.log("work");
    }
}
//create object
let engobj = new Engineer();
console.log(engobj.eat);