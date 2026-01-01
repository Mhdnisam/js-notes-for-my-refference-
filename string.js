// string

let str = "nisam";
console.log(str[0])

// template literals

let line = `this is a backtuck`;
console.log(line);
console.log(typeof(line));

// eg:

let obj = {
    item: "pen",
    price: 34,
};
console.log("the cost of", obj.item, "is", obj.price , "rupees");

// using template iteral
console.log(`the cost of ${obj.item} is ${obj.price} rupee`); 

// escape characters
 
console.log("hi \n nisam");
console.log("hi \t nisam"); // tab

let n = "hello\nnisam";
console.log(n.length); //11 only count \n as 1

//string method

let s = "nisam";
let snew = s.toUpperCase();
console.log(s);
console.log(snew);

// spliting or getting what we want from a string
let str1 = "12i3i34u4yy42";
console.log(str1.slice(0, 8));

let fullname = prompt("enter your name");
console.log("@" + fullname + fullname.length);