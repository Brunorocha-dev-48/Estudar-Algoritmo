function verificarLuz() {

    let chave1 = document.getElementById("chave1").value;
    let chave2 = document.getElementById("chave2").value;

    // OU exclusivo: verdadeiro apenas quando as chaves são diferentes
    if (chave1 != chave2) {

        document.getElementById("lampada").src = "lampada-acesa.png";
        document.getElementById("resultado").innerText = "A luz está acesa!";

    } else {

        document.getElementById("lampada").src = "lampada-apagada.png";
        document.getElementById("resultado").innerText = "A luz está apagada!";

    }

}
