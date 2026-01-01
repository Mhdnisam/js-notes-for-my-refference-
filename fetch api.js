// const URL = "https://api.imgflip.com/get_memes"

// let promise = fetch(URL);
// console.log(promise);

// // using async await

// const getApi = async () => {
//     console.log("get data....")
//     let response = await fetch(URL);
//     console.log(response); // json format
//     // console.log(response.status);
//     let data = await response.json();
//     console.log(data)
// }

//




// fetch = function used for making http requests to fetch resources
// fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
//   .then(response => {
//     // Step 1: Check the response "container"
//     return response.json(); 
//   })
//   .then(data => {
//     // Step 2: Use the actual data
//     console.log(data);
//   });

//
const url = 'https://pokeapi.co/api/v2/pokemon/pikachu'

async function getData() {
    const response = await fetch(url)
    const data = await response.json()
    console.log(data);
}
getData()