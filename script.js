const apikey = '39e454826ce745bfb58fdc7a9f5a4dfd';
let apiurl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';
const searchbox = document.querySelector('.searchbox');
const searchbtn = document.querySelector('.search button');




async function weathercall(city){
  let response = await fetch(apiurl+encodeURIComponent(city) +`&appid=${apikey}`);
  if(response.status==404){
  alert('Invalid City Name !!');
}

else{
 let data = await response.json();

  console.log(data);
  document.querySelector('.city').innerHTML = data.name;
  document.querySelector('.temp').innerHTML = Math.round(data.main.temp) +"°C";
  document.querySelector('.humidity').innerHTML = data.main.humidity +" %";
  document.querySelector('.wind').innerHTML = data.wind.speed +" km/h";

  let img = document.createElement('img');
  if (data.weather[0].main === 'Clear') {
  img.src = '/Projects/javaScript_project/WetherForecast_Project/clear.png';
  img.alt = 'Clear weather';
  
} else if (data.weather[0].main === 'Clouds') {
  img.src = '/Projects/javaScript_project/WetherForecast_Project/cloud.png';
  img.alt = 'Cloudy weather';
  
} else if (data.weather[0].main === 'Rain') {
  img.src = '/Projects/javaScript_project/WetherForecast_Project/rain.png';
  img.alt = 'Rainy weather';
  
} else if (data.weather[0].main === 'Snow') {
  img.src = '/Projects/javaScript_project/WetherForecast_Project/snow.png';
  img.alt = 'Snowy weather';
  
} else if (data.weather[0].main === 'Haze' || data.weather[0].main === 'Mist') {
  img.src = '/Projects/javaScript_project/WetherForecast_Project/haze.png';
  img.alt = 'Hazy weather';
  
}
let containerimg = document.querySelector('.img2')
 containerimg.innerHTML = "";
 containerimg.appendChild(img);

   document.querySelector('.weather').style.display = 'block';

  

  
}
 }

searchbtn .addEventListener("click",function() {
  let city = searchbox.value.trim();
  if(city !== "")
  {
    weathercall(city);
  }
  
  
  });


// simple weather forecast project
