const formulario = document.getElementById("formCadastro");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const senha = document.getElementById("senha").value;

    if(nome === "" || email === "" || telefone === "" || senha === ""){
        mensagem.style.color = "red";
        mensagem.textContent = "Preencha todos os campos!";
    }

    else if(senha.length < 6){
        mensagem.style.color = "red";
        mensagem.textContent = "A senha deve ter pelo menos 6 caracteres!";
    }

    else{
        mensagem.style.color = "green";
        mensagem.textContent = "Cadastro realizado com sucesso!";
    }

});