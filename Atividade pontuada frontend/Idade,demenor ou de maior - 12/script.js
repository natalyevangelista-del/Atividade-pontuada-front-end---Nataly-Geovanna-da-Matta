function verificarIdade(){

    const idade = Number(document.getElementById("idade").value);

    const resultado = document.getElementById("resultado");

    if(idade >= 18){

        resultado.innerHTML = "Você é maior de idade.";

    }

    else{

        resultado.innerHTML = "Você é menor de idade.";

    }

}

function mudarCor(){

    const cores = [
        "#e6ccff",
        "#d9b3ff",
        "#c299ff",
        "#ffccff",
        "#ccf2ff",
        "#ffe6cc"
    ];

    const corAleatoria =
    cores[Math.floor(Math.random() * cores.length)];

    document.body.style.backgroundColor = corAleatoria;

}