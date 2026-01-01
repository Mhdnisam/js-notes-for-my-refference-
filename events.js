// events handling in js
let btn1 = document.querySelector("#btn1");
btn1.onclick = () => {
    console.log("btn1 was clicked");
    let a = 25;
    a++;
    console.log(a);
}

let div = document.querySelector(".divEvent");
div.onmouseover = () => {
    console.log("mouse enterd  to this div")
}

// events in objects

let p = document.querySelector(".pa");
p.onclick = (e) => {
    console.log(e);
    console.log(e.type);
    console.log(e.target);
    console.log(e.clientX, e.clientY);

}

// event listeners
// addEventListener
let btn2 = document.querySelector("#btn2");
btn2.addEventListener("click", (evt) => {
    console.log("button was clicked first");
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX, evt.clientY);
})
//
btn2.addEventListener("click", () => {
    console.log("button was clicked second ");
})
//
const third = () => {
    console.log("button was clicked third ");
};
btn2.addEventListener("click", third);
//
btn2.addEventListener("click", () => {
    console.log("button was clicked fourth ");
})

// node.removeEventListener

btn2.removeEventListener("click", third);

//toggle

let mode = document.querySelector("#mode");
let crrMode = "light";
let body = document.querySelector("body");
mode.addEventListener("click", () =>{
    if (crrMode === "dark") {
        crrMode = "light";
        // document.querySelector("body").style.backgroundColor = "black";
        // document.querySelector("body").style.color = "white";
        body.classList.add("light");
        body.classList.remove("dark")
    }else{
        crrMode = "dark";
        // document.querySelector("body").style.backgroundColor = "white";
        // document.querySelector("body").style.color = "black";
        body.classList.add("dark");
        body.classList.remove("light")

    }
    console.log(`mode change to ${crrMode}`);
})
