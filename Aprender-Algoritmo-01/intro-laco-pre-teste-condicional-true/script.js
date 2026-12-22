function pagarDivida() {

    let divida = Number(document.getElementById("divida").value);
    let saldo = divida;
    let parcelas = 0;
    let pagamento;

    // Laço pré-teste: a condição é verificada ANTES de cada repetição
    while (saldo > 0 && parcelas < 10) {

        pagamento = Number(prompt(
            "Saldo devedor: R$ " + saldo.toFixed(2) +
            "\nDigite o valor do pagamento:"
        ));

        saldo = saldo - pagamento;
        parcelas = parcelas + 1;
    }

    let resultado = document.getElementById("resultado");

    if (saldo <= 0) {
        resultado.innerText =
            "Dívida quitada!" +
            "\nPagamentos realizados: " + parcelas;
    } else {
        resultado.innerText =
            "Limite de pagamentos atingido." +
            "\nSaldo devedor: R$ " + saldo.toFixed(2);
    }

}
