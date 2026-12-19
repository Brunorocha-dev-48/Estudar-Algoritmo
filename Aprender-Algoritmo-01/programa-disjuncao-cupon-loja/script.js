function verificarDesconto() {

    let cupom = document.getElementById("cupom").value;

    let clienteVip = document.getElementById("clienteVip").value;

    if (cupom == "true" || clienteVip == "true") {

        document.getElementById("resultado").innerText =
            "Desconto concedido!";

    } else {

        document.getElementById("resultado").innerText =
            "Desconto não concedido!";

    }
}
