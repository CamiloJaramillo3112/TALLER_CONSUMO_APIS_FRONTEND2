
import { get } from "../core/apiClient.js";

export async function fetchPhotos(){

return await get("https://jsonplaceholder.typicode.com/photos?_limit=12");

}
