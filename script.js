let pessoas = [];

function adicionar() {
    let nome = document.getElementById("nome").value;
    let idade = Number(document.getElementById("idade").value);

    if (nome === "" || idade <= 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    pessoas.push({
        nome: nome,
        idade: idade
    });

    let item = document.createElement("li");
    item.innerHTML = nome + " - " + idade + " anos";

    document.getElementById("lista").appendChild(item);

    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
}

function analisar() {
    if (pessoas.length === 0) {
        alert("Nenhuma pessoa cadastrada!");
        return;
    }

    let resultado = "";

    for (let i = 0; i < pessoas.length; i++) {
        let nome = pessoas[i].nome;
        let idade = pessoas[i].idade;

        if (idade < 16) {
            resultado += nome + " - não pode votar!<br>";
        } else if (idade < 16 || idade >= 60) {
            resultado += nome + " - voto facultativo<br>";
        } else {
            resultado += nome + " - voto obrigatório<br>";
        }
    }

    document.getElementById("resultado").innerHTML = resultado;
}