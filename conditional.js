 // conditional statement

 let age = 25;

 if (age >= 18){
    console.log("you are adult");
 }

  if (age < 18){
    console.log("you are not eligible");
 }



// dark mode

let mode = 'light';
let color;

if(mode ==="dark"){
    color = "black";
}
if(mode === "light"){
    color = "white"
}
console.log(color);

// if else

let age2 = 30;
if (age2 >= 18){
    console.log("your are an adult");
}
else{
    console.log("you are not an adult");
}

// dark mode 2
let mode1 = "dark";
let color1;
if (mode1 === "dark-mode"){
    color1 = "dark black";
}else {
    color1 = "navy blue";
}
console.log(color1);

// odd or even
 let number = 10;
// (number / 2 === 0)
 if  (number / 2 % 1){
    console.log("odd number");
 }else{
    console.log("even number");
 }

 // syntax -> rules
// else-if statements

let mark = 30;

if (mark >= 60){
    console.log("excellent");
}else if (mark >= 50){
    console.log("good");
}else{
    console.log("bad");
}


// operator 
// ternary operator
// it is working on 3 operands (condition? true output: false output)

let age3 = 40;
let result = age3 > 18 ? "adult" : "minor";
console.log(result);

//
let age4 = 10;
age4 >= 18 ? console.log("adult"): console.log("minor"); 


//MDN Docs - site
//switch note use widely (same as if else )

const exp = "android";
switch(exp) {
    case "android":
        console.log("android is good");
        break;
    case "xiaomi":
    case "nothing":
        console.log("xiaomi and nothing are average");
        break;
    default:
        console.log(`sorry, we are not provide ${exp}.`);
}

// example 2

let exp2 = "orange";
switch(exp2){
    case "orange":
        console.log("orange are 50 rupees per kg");
        break;
    case "apple":
    case "watermelon":
        console.log("apple and watermelon are 60 per kg");
        break;
    default:
        console.log(`sorry, we are out of stock for ${exp2}.`);
}

 // alert and prompt

//  alert("hello");
// let name = prompt("hello");
// console.log(name);

// example - is it multiply of 5

// let multiply = prompt("enter a number:");
// if (multiply % 5 === 0){
//     console.log(multiply, "is multiply of 5");
// }else{
//       console.log(multiply, "is not multiply of 5");
// }

// grade according to thier mark

// let mark1 = prompt("enter your number(0-100)");
// if(mark1 >= 80 && mark1 <= 100){
//     console.log("A Grade");
// }else if(mark1 >=70 && mark1 <= 89){
//     console.log("B Grade");
// }else if(mark1 >= 60 && mark1 <=69){
//     console.log("C Grade");
// }else if(mark1 >= 50 && mark1 <= 59){
//     console.log("D Grade");
// }else{
//     console.log("Failed");
// }




