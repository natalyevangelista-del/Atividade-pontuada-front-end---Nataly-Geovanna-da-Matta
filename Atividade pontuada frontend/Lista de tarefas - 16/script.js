function adicionarTarefa(){

    const input =
    document.getElementById("tarefa");

    const texto =
    input.value;

    if(texto === ""){

        alert("Digite uma tarefa!");

    }

    else{

        const lista =
        document.getElementById("lista");

        const novaTarefa =
        document.createElement("li");

        novaTarefa.innerHTML = texto;

        lista.appendChild(novaTarefa);

        input.value = "";

    }

}