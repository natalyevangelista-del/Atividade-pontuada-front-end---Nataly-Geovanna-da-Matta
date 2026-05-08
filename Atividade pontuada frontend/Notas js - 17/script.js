function calcularMedia(){

    const nota1 =
    Number(document.getElementById("nota1").value);

    const nota2 =
    Number(document.getElementById("nota2").value);

    const media =
    (nota1 + nota2) / 2;

    const resultado =
    document.getElementById("resultado");

    if(media >= 7){

        resultado.innerHTML =
        "Média: " + media.toFixed(1) +
        " - Aluno aprovado!";

    }

    else{

        resultado.innerHTML =
        "Média: " + media.toFixed(1) +
        " - Aluno reprovado!";

    }

}