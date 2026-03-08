export function renderGallery(photos){

const container = document.getElementById("gallery");

container.innerHTML = photos.map(photo => `
<div class="card">

<img src="https://picsum.photos/300/200?random=${photo.id}">

<p>Foto ${photo.id}</p>

</div>
`).join("");

}