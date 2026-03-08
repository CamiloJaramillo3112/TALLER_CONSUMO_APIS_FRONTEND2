
import { get } from "../core/apiClient.js";

const API_KEY="YOUR_API_KEY";

export async function getWeather(city){

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

return await get(url);

}
