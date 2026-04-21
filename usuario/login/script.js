
const list = document.querySelectorAll('.lista');

function activeLink(){
    list.forEach((item) =>
    item.classList.remove('listaativo'));
    this.classList.add('listaativo');
}

list.forEach((item) =>
item.addEventListener('click', activeLink));