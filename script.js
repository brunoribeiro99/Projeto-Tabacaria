
const produtos = [
    {
        nome: "Pod Descartável 5000 Puffs",
        preco: "R$ 85,00",
        imagem: "produto1.jpg"
    },
    {
        nome: "Seda King Size Slim",
        preco: "R$ 12,00",
        imagem: "produto2.jpg"
    },
    {
        nome: "Isqueiro Recarregável Neon",
        preco: "R$ 25,00",
        imagem: "produto3.jpg"
    },
    {
        nome: "Narguile Completo Premium",
        preco: "R$ 350,00",
        imagem: "produto4.jpg"
    }
];


function carregarProdutos() {
    const grade = document.getElementById('grade-produtos');
    

    grade.innerHTML = produtos.map(item => `
        <article class="item-produto">
            <img src="${item.imagem}" alt="${item.nome}">
            <h4>${item.nome}</h4>
            <p class="preco">${item.preco}</p>
            <button>Comprar</button>
        </article>
    `).join(''); 
}

carregarProdutos();



const list = document.querySelectorAll('.lista');

function activeLink(){
    list.forEach((item) =>
    item.classList.remove('listaativo'));
    this.classList.add('listaativo');
}

list.forEach((item) =>
item.addEventListener('click', activeLink));