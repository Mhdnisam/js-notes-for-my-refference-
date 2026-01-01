// loops are used to execut a piece code again and again


for (let i = 1; i <= 5; i++){
    console.log("hi");
} 

// calculate sum of 1 to 5
let sum = 0;
for(i = 1 ; i <= 100; i++){
    sum = sum + i;
}
console.log(sum); 


// while loop

let x = 1;
while(x <= 5){
    console.log("x =", x);
    x++;
}

// print something for 5 times
let sum1 = 1;
while(sum1 <= 5){
    console.log("count");
    sum1++;
}


// do while
let a = 20;
do{
    console.log("hello");
    a++;
}while (a <= 30);

// for of loop
let size = 0;
let str = "nisam";
for(let i of str){ 
     //iterate -> characters
    console.log(i);
    size++;
}
console.log(size);

// for in loop

let student = {
    name: "nisam",
    age: 22,
    palce: "nadapuram",
};

for (let key in student){
    console.log("key =", key, "value=", student[key])
}

// print 0 to 100

for(b = 1; b <= 100; b++){
    console.log(b);
}


// even number from 0 - 100

for (num = 0; num <= 100; num++){
    if (num % 2 === 0){
        console.log("number =", num);
    }
}

// game

// let game = 25;
// let user = prompt("guess a number from 0 to 100:");
// while(user != game){
//    user =  prompt("you entered a wrong number , guess again");
// }
// console.log("congratulation , you got the correct value");
