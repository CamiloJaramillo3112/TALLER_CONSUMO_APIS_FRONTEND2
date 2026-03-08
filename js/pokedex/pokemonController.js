
import { getPokemon } from "./pokemonService.js";
import { renderPokemon } from "./pokemonView.js";

export function initPokedex(){

const form=document.getElementById("pokemonForm");

form.addEventListener("submit",async e=>{

e.preventDefault();

const name=document.getElementById("pokemonName").value.toLowerCase();

const pokemon=await getPokemon(name);

renderPokemon(pokemon);

});

}
