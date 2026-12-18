const painel = document.querySelector("#painel-alvo");
const seletorFundo = document.querySelector("#seletor-fundo");
const btnDestaque = document.querySelector("#btn-destaque");
const btnRestaurar = document.querySelector("#btn-restaurar");

const COR_FUNDO_INICIAL = "#131924";
const COR_TEXTO_INICIAL = "#e2e8f0";
const TAMANHO_FONTE_INICIAL = "16px";

const COR_TEXTO_DESTAQUE = "#ffe205";
const TAMANHO_FONTE_DESTAQUE = "19px";

function alterarCorFundo() {
    const corEscolhida = seletorFundo.value;
    painel.style.backgroundColor = corEscolhida;
}

function destacarComponente() {
    painel.style.color = COR_TEXTO_DESTAQUE;
    painel.style.fontSize = TAMANHO_FONTE_DESTAQUE;
}

function restaurarComponente() {
    painel.style.backgroundColor = COR_FUNDO_INICIAL;
    painel.style.color = COR_TEXTO_INICIAL;
    painel.style.fontSize = TAMANHO_FONTE_INICIAL;
    seletorFundo.value = COR_FUNDO_INICIAL;
}

seletorFundo.addEventListener("change", alterarCorFundo);
btnDestaque.addEventListener("click", destacarComponente);
btnRestaurar.addEventListener("click", restaurarComponente);