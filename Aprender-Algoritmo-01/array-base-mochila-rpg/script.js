// O array é criado FORA da função, para guardar os itens entre os cliques
let mochila = [];

function adicionarItem() {

    let campo = document.getElementById("item");
    let item = campo.value;

    if (item != "") {

        // push: acrescenta o item no final do array
        mochila.push(item);
        campo.value = "";

    } else {

        alert("Digite o nome de um item!");

    }

    // Monta a lista percorrendo o array com o laço for
    let lista = "";

    for (let i = 0; i < mochila.length; i++) {
        lista = lista + (i + 1) + ". " + mochila[i] + "\n";
    }

    document.getElementById("lista").innerText = lista;

    if (mochila.length > 0) {

        document.getElementById("resumo").innerText =
            "Total de itens: " + mochila.length +
            "\nPrimeiro item: " + mochila[0] +
            "\nÚltimo item: " + mochila[mochila.length - 1];

    } else {

        document.getElementById("resumo").innerText = "A mochila está vazia.";

    }

}
