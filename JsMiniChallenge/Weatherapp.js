// const { document } = require("postcss");

let searchbutton= document.querySelector('.fa-magnifying-glass');
let temp =document.querySelector('.temp');
let cityname =document.querySelector('.city-name');
let humidity=document.querySelector('.humidity');
let windspeed = document.querySelector('.windspeed');
let input=document.querySelector(".child-cart1 input")



async function getweather(city) {
    let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=03a80fe5efc7484e996170739251408&q=${city}&aqi=no`);
    console.log(response);
    if(response.status==404){
 document.querySelector(".card2").style.display = "none";
 document.querySelector(".error").style.display = "block";
    }
    else{
    let data = await response.json();
      temp.textContent = data.current.temp_c + '°C';
      humidity.textContent=data.current.humidity +'%';
      windspeed.textContent=data.current.wind_kph +'km/h';
          document.querySelector(".card2").style.display = "block";
          document.querySelector(".error").style.display = "none";
          cityname.textContent=city;
    }
}

searchbutton.addEventListener('click',()=>{
    getweather(input.value);
 
})