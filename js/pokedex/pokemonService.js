
import { get } from "../core/apiClient.js";

export async function getPokemon(name){

return await get(`https://pokeapi.co/api/v2/pokemon/${name}`);

}
