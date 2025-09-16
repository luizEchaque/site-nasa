

const divInputs = document.getElementById("inputs");
const botao = document.createElement('button');
botao.textContent = "Clique aqui para pesquisar a imagem";

divInputs.appendChild(botao);

botao.addEventListener('click', () => {
    const ano = document.getElementById('ano').value;
    let mes = document.getElementById('mes').value.padStart(2, '0');
    let dia = document.getElementById('dia').value.padStart(2, '0');

    const url = 'https://api.nasa.gov/planetary/apod?api_key=qG71RdnWSXe8In2RETv258DAjSPkUx61x4Ty46ta&date=' + ano + '-' + mes + '-' + dia
    pesquisar(url).then((resultado) => {
        if (!resultado) {
        console.error("Nenhum resultado retornado da API.");
        return;
        }

        const containerId = document.getElementById('insertDados');
        containerId.innerHTML = "";
        const imagem = document.createElement('img');
        imagem.src = resultado.url;
        const titulo = document.createElement('h1');
        titulo.textContent = resultado.title;
        const desc = document.createElement('p');
        desc.textContent = resultado.explanation;

        containerId.appendChild(titulo);
        containerId.appendChild(imagem);
        containerId.appendChild(desc);
    })
});

const pesquisar = async (url) => {
    try {
        const resposta = await fetch(url);
        if (!resposta.ok){
            console.error('erro: ${resposta.stats, resposta.statusText}');
            return null;
        }
        const dados = await resposta.json();
        return dados;
    } catch (error) {
        console.error(`ERRO: ${error}`);
        return null
    }
};