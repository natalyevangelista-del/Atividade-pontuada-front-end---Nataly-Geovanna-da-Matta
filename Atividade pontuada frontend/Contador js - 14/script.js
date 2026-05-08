let valor = 0;

const contador =
document.getElementById("contador");

function atualizar(){

    contador.innerHTML = valor;

}

function aumentar(){

    valor++;

    atualizar();

}

function diminuir(){

    valor--;

    atualizar();

}

function zerar(){

    valor = 0;

    atualizar();

}