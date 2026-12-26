function calcularMedia() {

    let soma = 0;
    let quantidade = 0;
    let lista = "";
    let nota;

    // Laço seletivo: a verificação de saída fica no MEIO do bloco.
    // while (true) repete sem parar, e o break encerra quando a nota é -1.
    while (true) {

        nota = Number(prompt("Digite a nota (0 a 10) ou -1 para encerrar:"));

        // Verificação de saída (no meio do bloco)
        if (nota == -1) {
            break;
        }

        // Só executa se o laço continuar
        if (nota >= 0 && nota <= 10) {

            soma = soma + nota;
            quantidade = quantidade + 1;
            lista = lista + "Nota " + quantidade + ": " + nota.toFixed(1) + "\n";

        } else {

            alert("Nota inválida! Digite um valor de 0 a 10.");

        }

    }

    document.getElementById("lista").innerText = lista;

    if (quantidade > 0) {

        let media = soma / quantidade;

        document.getElementById("resumo").innerText =
            "Notas informadas: " + quantidade +
            "\nMédia da turma: " + media.toFixed(1);

    } else {

        document.getElementById("resumo").innerText =
            "Nenhuma nota foi informada.";

    }

}
