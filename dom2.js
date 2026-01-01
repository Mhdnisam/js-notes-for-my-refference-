// attributes

let a = document.querySelector("div");
console.log(a);

let id = a.getAttribute("id");
console.log(id);

let b = a.getAttribute("name");
console.log(b);

//getAttribute

let para = document.querySelector("p");
console.log(para);

let id1 = para.getAttribute("class");
console.log(id1);


// setAttribute

let para1 = document.querySelector("p");
// para1.setAttribute("class", "new value");
// console.log(para1.getAttribute("class"));
// console.log(para1);
console.log(para1.setAttribute("class", "new word"));

// style = node.style

let x = document.querySelector("div");
console.log(x);
// x.style.visibility = "hidden";
x.style.backgroundColor = 'green';
x.style.backgroundColor = 'vilot';
x.style.fontSize = "26px";
x.innerText = "Hello!";

// insert elements
// creating
let btn = document.createElement("button");
btn.innerText = 'click me';
console.log(btn);


// add the element

let div = document.querySelector("div");
// div.append(btn);
// div.prepend(btn);
// div.before(btn);
div.after(btn);

// add a new line without add in html
let newLine = document.createElement("h1");
newLine.innerHTML = "<i>Hi, how are you?</i>";
document.querySelector("body").prepend(newLine);

// remove/delete

let para2 = document.querySelector("p");
para2.remove();

// append child

let child = document.querySelector("li");
child.innerText = "hello";
let parent = document.querySelector("#list");
parent.appendChild(child);

// remove child

let list1 = document.querySelector("#list");
let child1 = list1.querySelector("li");
list1.removeChild(child1);

// example

let btn1 = document.createElement("button");
btn1.innerText = "click me";
btn1.style.backgroundColor = "red";
btn1.style.color = "white";
document.querySelector("body").prepend(btn1);
console.log(btn1)

// example2

let para3 = document.querySelector("p");
// para3.getAttribute("content");
// para3.setAttribute("content", "newContent"); // this is not a right way or not use this
// para3.classList.add("newContent");
para3.classList.remove("newContent");