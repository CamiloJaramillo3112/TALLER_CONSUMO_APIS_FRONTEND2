
import { fetchPhotos } from "./galleryService.js";
import { renderGallery } from "./galleryView.js";

export async function initGallery(){

const photos = await fetchPhotos();
renderGallery(photos);

}
