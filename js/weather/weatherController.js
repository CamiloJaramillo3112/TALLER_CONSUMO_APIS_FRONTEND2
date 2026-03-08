
import { getWeather } from "./weatherService.js";
import { renderWeather } from "./weatherView.js";

export function initWeather(){

const form=document.getElementById("weatherForm");

form.addEventListener("submit",async e=>{

e.preventDefault();

const city=document.getElementById("city").value;

const data=await getWeather(city);

renderWeather(data);

});

}
