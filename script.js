function cadastrar(event) {

    event.preventDefault(); 

    const nome = document.getElementById("nome").value;

    alert("Dados do " + nome + " cadastrados!");

    document.getElementById("form-cadastro").reset();
}