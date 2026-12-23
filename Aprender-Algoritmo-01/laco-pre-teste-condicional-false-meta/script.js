function alcancarMeta() {

    let saldo = Number(document.getElementById("saldoInicial").value);
    let meta = Number(document.getElementById("meta").value);
    let depositos = 0;
    let deposito;

    // Laço pré-teste de controle falso:
    // repete enquanto a meta NÃO foi atingida (condição "saldo >= meta" falsa)
    while (!(saldo >= meta) && depositos < 10) {

        deposito = Number(prompt(
            "Saldo atual: R$ " + saldo.toFixed(2) +
            "\nFalta: R$ " + (meta - saldo).toFixed(2) +
            "\nDigite o valor do depósito:"
        ));

        saldo = saldo + deposito;
        depositos = depositos + 1;
    }

    let resultado = document.getElementById("resultado");

    if (saldo >= meta) {
        resultado.innerText =
            "Meta atingida!" +
            "\nDepósitos realizados: " + depositos +
            "\nSaldo final: R$ " + saldo.toFixed(2);
    } else {
        resultado.innerText =
            "Limite de depósitos atingido." +
            "\nSaldo atual: R$ " + saldo.toFixed(2) +
            "\nFalta: R$ " + (meta - saldo).toFixed(2);
    }

}
