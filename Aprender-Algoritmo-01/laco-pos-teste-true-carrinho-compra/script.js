function iniciarCompras() {

    let total = 0;
    let quantidade = 0;
    let lista = "";
    let preco;
    let resposta;

    // Laço pós-teste de controle verdadeiro (forma interativa):
    // o bloco executa primeiro, e a condição é verificada depois.
    // Repete enquanto o usuário responder "S".
    do {

        preco = Number(prompt("Digite o preço do produto:"));

        total = total + preco;
        quantidade = quantidade + 1;
        lista = lista + "Produto " + quantidade + ": R$ " + preco.toFixed(2) + "\n";

        resposta = prompt("Deseja adicionar outro produto? (S/N)");

    } while (resposta == "S" || resposta == "s");

    document.getElementById("lista").innerText = lista;

    document.getElementById("resumo").innerText =
        "Quantidade de produtos: " + quantidade +
        "\nTotal da compra: R$ " + total.toFixed(2);

}
