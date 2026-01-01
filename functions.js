// function definition

function myFunction(){
    console.log("welcome to my world");
    console.log("this is a virtual world");
}
myFunction();

// parameter

function Function1(msg){
    //parameter -> input
    console.log(msg);
}
//NaN = not a number
Function1("how are you"); // argument

// 2 number, sum

function sum(a, b){
    console.log(a + b);
}
sum(4, 6);
sum(30, 32);


// function return

function num(a, b){
    //(a,b) local variable -> scope
    n = a + b;
    return n;
}
let m = num(4, 5);
console.log(m);


// arrow functions // modern js

const arr = (a, b) => {
    console.log(a + b);
};
arr(4,9)

// mul

const arr1 = (a, b) =>{
    console.log(a * b)
}
arr1(5, 10)

// vowels

function vowelFunction(str){
    let count = 0;
    for(const char of str){
        if (char === "a" || char ==="e" || char === "i" || char === "o" || char ==="u")
        {
            count++;
        }
    }
    return count;
}
vowelFunction("nisam") // for printing
vowelFunction("hello how are you")
let v = vowelFunction("muhammed nisam");
console.log(v);


// using arrow

const vowel = (str) =>{
    let count = 0;
    for(const char of str){
        if (char === "a" || char ==="e" || char === "i" || char === "o" || char ==="u")
        {
            count++;
        }
    }
    return count;
}
console.log(vowel("nisam"));


// foreach  // higher order function / method
// callbacks
//higher order function / method
let arr2 = [1, 3, 4, 5 ,9];

arr2.forEach(function valu(val){
    console.log(val);
})
//USING  arrow
arr2.forEach ((val, idx, arr) =>{
    console.log(val, idx, arr);
});
// find sqr
let sqr = [2, 4, 5, 6];
sqr.forEach((val) => {
    console.log(val * val);
});

// another
let sqr1 = [4, 6, 8, 16];
let sqre = (sqr) => {
    console.log(sqr);
};
sqr1.forEach(sqre);

// map()

let nums = [1, 3, 4, 5 ,6];
let newarr = nums.map((val) => {
    // console.log(val);
    return val;
})
console.log(newarr);

// filter ()

let filter = nums.filter((val) => {
    return val % 2 === 0;
})
console.log(filter);

//reduce()

let rdc = [ 1, 2, 3, 4];
let output = rdc.reduce((rslt, val) =>{
    return rslt > val ? rslt : val;55
});
console.log(output);

// example
let mark = [30, 60, 90, 95 ,100];
let score = mark.filter((val)=>{
    return val >= 90;
})
console.log(score);

// example 2

let g = prompt("enter a number :");
let arry = [];
for (let i = 1; i <= g; i++){
    arry[i - 1] = i;
}
console.log(arry);

let add1 = arry.reduce((rst, val1)=>{
    return rst + val1;
});
console.log("sum = ", add1);

let prdt = arry.reduce((rst, val) =>{
    return rst * val;
});
console.log("factorial =", prdt);