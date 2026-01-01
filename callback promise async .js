//sync
function hello(){
    console.log("hello")
};
setTimeout(hello, 2000)

setTimeout(() =>{
    console.log("arrow function");
},2000);

// callbacks

function calc(a, b, callback){
    const result = (a + b) ;
    callback(result);
}

calc(3, 5, function(sum){
    console.log("the sum =", sum);
});

//
function sum(a, b){
    console.log(a + b);
}

function calc1(a, b, sumCallback){
    sumCallback(a, b);
}

calc1(3, 4, (a, b) => {
    console.log(a + b);
});

// callback hell

//nesting

let age =  19;
if(age> 18){
    if(age >60){
        console.log("senior");
    }else{
        console.log("middle");
    }
}else{
    console.log("child");
}

//

for(let i = 0; i < 5; i++){
    let str = "";
    for(let j = 0; j < 5; j++){
        str = str + j;
    }
    console.log(i, str);
}

// callback nesting = callback hell

// function getData(dataId, getNextData){
//     // console.log("data", dataId);
//     setTimeout(() =>{
//         console.log("data", dataId);
//         if(getNextData){
//             getNextData();
//         }    
//     }, 2000);
// }   
// getData(1, () => {
//     console.log("getting data2.....")
//     getData(2, () => {
//         console.log("getting data3.....")
//         getData(3, () =>{
//             console.log("getting data4.....")
//             getData(4)
//         })
//     })
// });

// promises

// let promise = new Promise((resolve, reject) => {
//     console.log("i am a promise");
//     // resolve(123)
//     reject("some error occurred")
// })


//
// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("i am a promise");
//         resolve("success");
//         // reject("network error");
//     })
// }

// let promise = getPromise();

// promise.then((res) => {
//     console.log("promise fulfilled", res);
// });

// promise.catch((err) => {
//     console.log("reject", err);
// });

//
// function getData(dataId, getNextData){
//     return new Promise((resolve, reject) => {
//         setTimeout(() =>{
//         // console.log("data", dataId);
//         // resolve("success")
//         reject("reject");
//         if(getNextData){
//             getNextData();
//         }    
//     }, 2000);
//     });
// }   

// promise chain

// function asyncFunc() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("some data1");
//             // resolve("success");
//             reject("rejected");
//         }, 2000);
//     }); 
// }
// console.log("fetching data1 ...");
// let p1 = asyncFunc();
// p1.then((res) => {
//     console.log(res);
// });
// p1.catch((err) => {
//     console.log(err);
// });

//

function asyncFunc1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("some data1...");
            resolve("success");
            // reject("rejected");
        }, 2000);
    }); 
}
function asyncFunc2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("some data2..");
            resolve("success2");
            // reject("rejected2");
        }, 2000);
    }); 
}
// another way
// console.log("fetching data1 ...");
// let p1 = asyncFunc1();
// p1.then((res) => {
//     console.log(res);
// });
// p1.catch((err) => {
//     console.log(err);
// });

// console.log("fetching data2 ...");
// let p2 = asyncFunc2();
// p2.then((res) => {
//     console.log(res);
// });
// p2.catch((err) => {
//     console.log(err);
// });

// another way

// console.log("fetching data1 ...");
// let p1 = asyncFunc1();
// p1.then((res) => {
//     console.log("fetching data2 ...");
//     let p2 = asyncFunc2();
//     p2.then((res) => {
//     });
// });

// another way

// console.log("fetching data1 ...");
// asyncFunc1().then((res) => {
//     console.log("fetching data2 ...");
//     asyncFunc2().then((res) => {
//     });
// });


//real starting of promise chain


function getData(dataId, getNextData){
    // console.log("data", dataId);
    return new Promise((resolve , reject) => {
    setTimeout(() =>{
        console.log("data", dataId);
        resolve("success");
    }, 2000);     
    });
}   

// let p1 = getData(1); // this is not mandatory
// getData(1).then((res) => {
//     console.log(res);
//     getData(2).then((res) => {
//         console.log(res);
//     })
// });

// clean way
// getData(1)
// .then((res) => {
//     return getData(2); })
//     .then((res) => {
//     return getData(3);
//     }).then((res) => {
//         console.log(res);
//     });


// async await  
// async function always returns a promise

async function hello() {
    console.log("hello");
}

function api() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("weather data");
            resolve(200);
        },2000);
    });
}

async function getWeatherData() {
    await api();
    await api();
}

//

async function getAllData() {
    console.log("getting data1....");
    await getData(1);
    console.log("getting data2....");
    await getData(2);
    console.log("getting data3....");
    await getData(3);
}

// IIFE

(async function (){
    console.log("getting data1....");
    await getData(1);
    console.log("getting data2....");
    await getData(2);
    console.log("getting data3....");
    await getData(3);
})(); 