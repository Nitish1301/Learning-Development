//Connect with index16.html file
//Fetch API(Application programming interface)
//->jab bhi ham koi resources ko receive or send krna chahte hai to hum fetch ka use karte hai
//Abpot fetch Api->fetch api provide an interface for fetching(sending/receiving) resources
//It uses request and response object
//The fetch method is used to fetch a resources (data)
//Syntax->let promise = fetch(url,[options])
let button = document.querySelector("button")
let jokepara = document.querySelector("h1")
let url = "https://uselessfacts.jsph.pl/api/v2/facts/random"

let getjoke = async()=>{
    let response = await fetch(url)
    console.log(response)
    //Note->Pahle api AJAX(javascript js and XML) Format me aate the lekin abb JSON(Javascript object notation) format me aate hai because json is easy 
    let data = await response.json()
    jokepara.innerText = data.text
}
button.addEventListener("click",()=>{setTimeout(()=>{
      getjoke()
    
},0)})
//   getjoke() //->yaha bhi get joke ko call kar sakte hai aur direct console me bhi kar sakte hai

//or
//Promise method se aise likhenge without use of async await

// function getjoke(){
//     fetch(url)
//     .then((response)=>{
//       return response.json()
//     })
//     .then((data)=>{
//      console.log(data)
//      jokepara.innerText = data.text
//     })
// }




//json() method : return a second promise that resolve with the result of parsing the response body text as json(Input is json , Output is js object)
//json method second promise return karta hai kyuki first promise already fetch return kar chuka hota hai