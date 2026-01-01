// classes and objects
const student = {
    fullName: "nisam",
    marks: 99.4,
    printMarks: function() {
        console.log("marks = ", this.marks);
    }
};
// prototype 
const employee = {
    callTax() {
    console.log("the tax rate is 10%");
},
};

const employee1 = {
    salary: 50000,
    callTax() {
    console.log("the tax rate is 10%");
    },
};
const employee2 = {
    salary: 60000,
};
const employee3 = {
    salary: 40000,
};
const employee4 = {
    salary: 30000,
};
employee1.__proto__ = employee;
employee2.__proto__ = employee;
employee3.__proto__ = employee;
employee4.__proto__ = employee;

// class

class cars  {
    start() {
        console.log("the car started");
    }
    stop() {
        console.log("the car stopped");
    }
    setBrand(brand){
        this.brandName = brand; 
    }
};

let fortuner = new cars();
fortuner.setBrand("toyota");
let lexus = new cars();
lexus.setBrand("lexus");

// constructor

class cars1  {
    constructor(brand, mileage) {
        console.log("creating a new object");
        this.brand = brand;
        this.mileage = mileage;
    }
    start() {
        console.log("the car started");
    }
    stop() {
        console.log("the car stopped");
    }
    // setBrand(brand){
    //     this.brandName = brand; 
    // }
};

let fortuner1 = new cars1("fortuner", 10); 
console.log(fortuner1);
let lexus1 = new cars1("lexus", 12);
console.log(lexus1);


// inheritence 

class Parent {
    hello() {
        console.log("hello");
    }
}

class Child extends Parent {

}

let obj = new Child();

// exmple

class person {
    constructor() {
        this.species = "homo sapiens";
    }
    eat() {
        console.log("he can eat");
    }
    sleep(){
        console.log(" he can sleep");
    }
    tablet(){
        console.log("give tablet and injuctions ");
    }
};

class engineer extends person {
    work() {
        console.log("he want to set a plan to a building");
    }
}

class doctor extends person{
    tablet(){
        console.log("give tablet");
    }
}
let obj1 = new engineer();
let obj2 = new doctor();


// super keyword


class person1 {
    constructor(branch) {
        console.log("enter parent constructor")
        this.species = "homo sapiens"
    }
    eat() {
        console.log("he can eat");
    }
};

class engineer1 extends person1 {
    constructor(branch){
        console.log("enter child constructor")
        super(); // to invoke parent class constructor
        this.branch = branch;
        console.log("exit child constructor")
    }
    work() {
        console.log("he want to set a plan to a building");
    }
}

let obj3 = new engineer1("chemical engineer");

// example task

let Data = "this is my website";
class User {
   constructor(name, email) {
    this.name = name;
    this.email = email;
   }

   viewData(){
    console.log("data = ", Data);
   }
};

class Admin extends User {
    constructor(name, email){
        super(name, email);
    }

    editData(){
        Data = "some new value";
    }
}
let admin = new Admin("admin", "admin@gmail.com");
let student1 = new User("nisam" , "nisam@gmail.com");
let student2 = new User("sali", "sali@gmail.com");
let student3 = new User("nidha", "nidha@gmail.com");
let teacher1 = new User("saidha", "saigha@gmail.com");

// error handling 

let a = 5;
let b = 10;
console.log("a =", a);
console.log("b =", b);
console.log("a + b =", a + b);
console.log("a + b =", a - b);
console.log("a + b =", a * b);
try{
    console.log("a + b =", a * c);
}catch(err){
    console.log(err);
}
console.log("a + b =", a / b);