
export async function get(url){

const res = await fetch(url);

if(!res.ok){
throw new Error("API Error");
}

return await res.json();

}
