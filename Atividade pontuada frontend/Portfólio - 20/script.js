function mostrarMensagem(){

    alert("Bem-vindo ao meu portfólio!");

}

function verProjeto(){

    alert("Projeto aberto com sucesso!");

}

const formulario =
document.getElementById("formulario");

const resultado =
document.getElementById("resultado");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome =
    document.getElementById("nome").value;

    const email =
    document.getElementById("email").value;

    const mensagem =
    document.getElementById("mensagem").value;

    if(
        nome === "" ||
        email === "" ||
        mensagem === ""
    ){

        resultado.style.color = "red";

        resultado.innerHTML =
        "Preencha todos os campos!";

    }

    else{

        resultado.style.color = "green";

        resultado.innerHTML =
        "Mensagem enviada com sucesso!";

    }

});