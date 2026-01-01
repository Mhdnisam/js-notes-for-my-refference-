// arrays
 
let students = [34, 44, 54, 56, 66];
console.log(students); 

let heros = ["ironman", "superman", "spiderman", "hulk", "minnal murali"];
console.log(heros);

// looping over an array

//print all elements of an array

 
for (let indx = 0 ; indx < heros.length; indx++){
    console.log(heros[indx]);
}

//

for( let i = 0; i < students.length; i++){
    console.log(students[i]);
}
//

for(let x of heros){
    console.log(x); 
}
// example
let marks = [85, 97, 44, 37, 76, 60];
let sum = 0;

// sum = marks[0] + marks[1] + marks[2] + marks[3] + marks[4] / marks.length;
for(let val of marks){
    sum = sum += val;
}
console.log(sum);
let average = sum / marks.length ;
console.log(`average mark of the class = ${average}.`);

// example2

let prices = [250, 645, 300, 900, 50];
let idx = 0;
for (let val of prices){
    // console.log(`the at index = ${val}`);
    let offer = val / 10;
    prices[idx] = prices[idx] - offer;
    console.log(`the offered value = ${prices[idx]}`);
    idx++; 
}
// using for loop;
for(let i = 0; i < prices.length; i++){
    let offer = prices[i] / 10;
    prices[i] -= offer;
}
console.log(prices)

// array methods

// push = add to end
// pop(): delete from end and return
// toString = covert array to string
 

let veg = ["potato", "tomato", "chilly"];
console.log(veg);
veg.push("lemon");
console.log(veg);
let del = veg.pop()
console.log(veg.toString());
console.log(del);

// concat
let a = ["34", "nisam"];
let b = ["stars", "sa"];
let d = [34 , 56, 77]
let c = a.concat(b, d);
console.log(c)
//unshift / shift
let val = a.shift();
let sft = b.unshift("saliha");
console.log("deleted value =", a.toString())
console.log(b);
// slice and splice
// slice return a piece of array
//splice change original array(add, remove, replace)

let e = [2, 4, 5, 6, 9, 20];
//add elements
// e.splice(2, 0, 34);

// console.log(e)

// delete
e.splice(1, 1);
console.log(e);
// replace elements
e.splice(3, 1, 300);
console.log(e);

// examples 

let comapnies = ["Boomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

// comapnies.splice(0, 1);
// console.log(comapnies);


// comapnies.splice(2, 1, "ola");
// console.log(comapnies);


comapnies.push("Amazon");
console.log(comapnies);