const API ='https://api.jikan.moe/v4/seasons/2011/fall?sfw';

async function fetcAnime(){
try{
    const responsable =await fetch(API_URL);
     console.log('hola mundo')
     if(!responsable.ok){
        throw new Error('error en la solicitud' + responsable.status);
    }
    const json =await responsable.json();
    const animes =json.data;

    mostrarTabla(animes)

} catch(error){
    document.getElementById('status').textContent='Error al cargar los datos'+ error.message;
}
}

function mostrarTabla(animes){
    const tbody =document.getElementById('tbody');

    animes.forEach(anime=> {
    const fila =document.createElement('tr')

    const titulo =anime.title_english || anime.title || '_';
    const sinopsis =anime.synopsis || '_';
    const anio =anime.year || '_';
    const imagen =anime.imagenes?.png.image_url || '_';
    const episodios =anime.episodes??  '_';

    fila.innerHTML= `
<td><img src="${imagen}" alt="$(titulo)" width="60"/></td>
<td>${titulo}</td>
<td>${sinopsis}</td>
<td>${anio}</td>
<td>{episodios}</td>
`;
    
    
    tbody.appendChild(fila);
});
document.getElementById('status').style.display ='none';
document.getElementById('tableWrap').style.display ='block';
}
fetcAnime();
 