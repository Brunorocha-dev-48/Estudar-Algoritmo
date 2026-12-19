function verificarReserva() {

    let assentoDisponivel =
        document.getElementById("assento").value;

    let pagamentoAprovado =
        document.getElementById("pagamento").value;

    if (assentoDisponivel == "true" && pagamentoAprovado == "true") {

        document.getElementById("resultado").innerText =
            "Reserva confirmada!";

    } else {

        document.getElementById("resultado").innerText =
            "Reserva não confirmada!";

    }

}
