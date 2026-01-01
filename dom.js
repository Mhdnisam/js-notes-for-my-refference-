// console.dir(window);//
// console.log(window);

// console.dir(window.document);//
// console.log(window.document);


// console.dir(document.body);// object
// console.log(document.body);// html code
// console.dir(document.body.childNodes[1]);//access
// document.body.childNodes[3].innerText = "abcd"
// document.body.style.background = "green";


// console.dir(document.head);
// console.log(document.head);


// dom manipulation


let heading = document.getElementById("heading");//h1
console.log(heading);
console.dir(heading);

let line = document.getElementsByClassName("line");
console.log(line);
console.dir(line);

let para = document.getElementsByTagName("p");
console.log(para);
console.dir(para);

// query selector

let element = document.querySelector("p"); // 1 st element
// console.log(element);
console.dir(element);


let elements = document.querySelectorAll("p");// all elements
// console.log(elements);
console.dir(elements);

// using class

let myclass = document.querySelector(".myclass");
console.dir(myclass);

let allmyclass = document.querySelectorAll(".myclass");
console.dir(allmyclass);

// using id

let myid = document.querySelector("#btn");
console.dir(myid);

let allmyid = document.querySelectorAll("#btn");
console.dir(allmyid);

// properties

//tagname = returns tag for elements nodes

console.log(allmyid.tagName);

// first child
console.dir(document.body.firstChild);

// innerHTML and innerText

let div = document.querySelector("div");
console.dir(div);
console.log(div.innerText);
console.log(div.innerHTML);

// text

let oldheading = document.querySelector("h2");
// console.log(oldheading);
let italic = oldheading.innerHTML = "<i>new heading</i>";
// console.log(italic);
let newline = oldheading.innerText = "new heading";
// console.log(newline);


// textContent

let hidden = document.querySelector("h4");
console.log(hidden.innerText);
console.log(hidden.innerHTML);
console.log(hidden.textContent);

//example
let appnd = document.querySelector("h6")
console.dir(appnd.innerText);
appnd.innerText = appnd.innerText + " apna college";

// example 2

let div1 = document.querySelectorAll(".box");
// console.log(div1);
// console.log(div1[0]);
// div1[1].innerText = "this is new text";

let idx = 1;
for(div of div1){
    // console.dir(div.innerText);
    div.innerText = `new value ${idx}`;
    idx++;
}
