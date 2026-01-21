const meusFilmesFavoritos = [
    {
        titulo: "Interestelar",
        ano: 2014,
        poster: "https://br.web.img2.acsta.net/r_1280_720/img/e7/aa/e7aa3aafba98ec994c06794f81c50c00.jpg"
    },
    {
        titulo: "Clube da Luta",
        ano: 1999,
        poster: "https://br.web.img3.acsta.net/medias/nmedia/18/90/95/96/20122166.jpg"
    },
    {
        titulo: "O Poderoso Chefão",
        ano: 1972,
        poster: "https://www.cineplayers.com/sites/default/files/posters/2020/08/god.jpg"
    }
];

const carregarFilmes = () => {
    const container = document.getElementById('filmes-container');
    container.innerHTML = "";

    meusFilmesFavoritos.map(filme => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${filme.poster}" alt="Poster de ${filme.titulo}">
            <div class="card-info">
                <h3>${filme.titulo}</h3>
                <p>${filme.ano}</p>
            </div>
        `;
        container.appendChild(card);
    });
};

const formulario = document.getElementById('filme-form');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const novoFilme = {
        titulo: document.getElementById('input-titulo').value,
        ano: document.getElementById('input-ano').value,
        poster: document.getElementById('input-poster').value
    };

    meusFilmesFavoritos.unshift(novoFilme);

    carregarFilmes();

    formulario.reset();
});

document.addEventListener('DOMContentLoaded', carregarFilmes);