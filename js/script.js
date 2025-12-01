const palavra_search = document.getElementById('palavra_search');
const content_list = document.getElementById('content-list');

async function carregarPalavras(palavra) {
    let res = await fetch("js/dados.json");
    let palavras = await res.json();

    let result = palavras.filter(p => 
        p.titulo.toLowerCase().includes(palavra.toLowerCase()) ||
        p.classe.toLowerCase().includes(palavra.toLowerCase()) ||
        p.corrsp.toLowerCase().includes(palavra.toLowerCase())
    );

    content_list.innerHTML = result.map(p => `
        <div class="palavra-list">
            <h1 class="palavra">${p.titulo}</h1>
            <h2 class="classe">${p.classe}</h2>
            <p class="descricao">${p.desc}</p>
        </div>
    `).join('')
}

palavra_search.addEventListener('input', () => {
    if (palavra_search.value.length === 0){
        content_list.innerHTML = ''
    } else {
        carregarPalavras(palavra_search.value);
    }

})