
const list = document.querySelectorAll('.lista');

function activeLink(){
    list.forEach(item => item.classList.remove('listaativo'));
    this.classList.add('listaativo');
}

list.forEach(item => item.addEventListener('click', activeLink));



const form = document.getElementById("form-cadastro");

const nome = document.getElementById("nome");
const cpf = document.getElementById("cpf");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const confirmar = document.getElementById("confirmar");
const tel = document.getElementById("tel");
const cep = document.getElementById("cep");


cpf.addEventListener("input", () => {
    let v = cpf.value.replace(/\D/g, "").slice(0, 11);
    cpf.value = v
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
});

tel.addEventListener("input", () => {
    let v = tel.value.replace(/\D/g, "").slice(0, 11);
    tel.value = v
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
});

cep.addEventListener("input", () => {
    let v = cep.value.replace(/\D/g, "").slice(0, 8);
    cep.value = v.replace(/(\d{5})(\d)/, "$1-$2");
});


/* VALIDAÇÃO */
form.addEventListener("submit", function(event) {
    event.preventDefault();

    let tudoOK = true;

    const regexNome = /^[A-Za-zÀ-ÿ\s]{3,}$/;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexCPF = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    const regexTel = /^\(\d{2}\)\s?\d{4,5}-\d{4}$/;
    const regexCEP = /^\d{5}-\d{3}$/;
    const regexSenha = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z]).{8,}$/;

    function validar(campo, regex) {
        if (regex.test(campo.value)) {
            campo.style.border = "2px solid #28a745";
        } else {
            campo.style.border = "2px solid #dc3545";
            tudoOK = false;
        }
    }

    validar(nome, regexNome);
    validar(email, regexEmail);
    validar(cpf, regexCPF);
    validar(tel, regexTel);
    validar(cep, regexCEP);
    validar(senha, regexSenha);

    if (confirmar.value === senha.value && confirmar.value !== "") {
        confirmar.style.border = "2px solid #28a745";
    } else {
        confirmar.style.border = "2px solid #dc3545";
        tudoOK = false;
    }

    if (!tudoOK) return;

    form.reset();
});