
export function renderPokemon(p){

const el=document.getElementById("pokemonCard");

el.innerHTML=`
<div class="card">
<h2>${p.name.toUpperCase()}</h2>
<img src="${p.sprites.other['official-artwork'].front_default}" width="200">
<p>Altura: ${p.height}</p>
<p>Peso: ${p.weight}</p>
<p>Habilidad: ${p.abilities[0].ability.name}</p>
</div>
`;

}
