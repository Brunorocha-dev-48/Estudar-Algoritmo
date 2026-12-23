function iniciarAtendimento() {

    let totalSenhas = Number(document.getElementById("totalSenhas").value);
    let senhaAtual = 1;
    let chamadas = "";

    // Laço pós-teste de controle falso:
    // o bloco executa primeiro, e a condição é verificada depois.
    // Repete enquanto NÃO (senhaAtual > totalSenhas), ou seja,
    // até que a senha atual ultrapasse o total emitido.
    do {

        chamadas = chamadas + "Chamando a senha " + senhaAtual + "\n";
        senhaAtual = senhaAtual + 1;

    } while (!(senhaAtual > totalSenhas));

    document.getElementById("lista").innerText = chamadas;

    document.getElementById("resumo").innerText =
        "Senhas chamadas: " + (senhaAtual - 1) +
        "\nAtendimento encerrado!";

}
