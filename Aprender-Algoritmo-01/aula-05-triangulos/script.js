// Tolerância para comparar números decimais sem erro de arredondamento
const TOLERANCIA = 1e-9;

function saoIguais(a, b) {
    return Math.abs(a - b) <= TOLERANCIA * Math.max(Math.abs(a), Math.abs(b), 1);
}

function mostrarErro(mensagem) {
    document.getElementById("resultado").innerHTML =
        "<p class='erro'>" + mensagem + "</p>";
}

function mostrarTriangulo(tipo, imagem) {
    document.getElementById("resultado").innerHTML = `
        <h3>${tipo}</h3>
        <img src="${imagem}" alt="${tipo}">
    `;
}

function calcularTriangulo() {

    const campo1 = document.getElementById("lado1").value;
    const campo2 = document.getElementById("lado2").value;
    const campo3 = document.getElementById("lado3").value;

    const lado1 = Number(campo1);
    const lado2 = Number(campo2);
    const lado3 = Number(campo3);

    const criterio = document.querySelector('input[name="criterio"]:checked').value;

    // 1) Validar os valores
    if (
        campo1 === "" || campo2 === "" || campo3 === "" ||
        !Number.isFinite(lado1) ||
        !Number.isFinite(lado2) ||
        !Number.isFinite(lado3) ||
        lado1 <= 0 || lado2 <= 0 || lado3 <= 0
    ) {
        mostrarErro("Informe três valores positivos válidos.");
        return;
    }

    // 2) Verificar se os lados formam um triângulo
    if (
        lado1 + lado2 <= lado3 ||
        lado1 + lado3 <= lado2 ||
        lado2 + lado3 <= lado1
    ) {
        mostrarErro("Essas medidas não formam um triângulo!");
        return;
    }

    // 3) Classificar pelo critério escolhido
    if (criterio === "lados") {

        if (saoIguais(lado1, lado2) && saoIguais(lado2, lado3)) {
            mostrarTriangulo("Equilátero", "equilatero.png");
        } else if (
            saoIguais(lado1, lado2) ||
            saoIguais(lado1, lado3) ||
            saoIguais(lado2, lado3)
        ) {
            mostrarTriangulo("Isósceles", "isosceles.png");
        } else {
            mostrarTriangulo("Escaleno", "escaleno.png");
        }

    } else {

        // Ordenar para pegar o maior lado
        const lados = [lado1, lado2, lado3].sort((a, b) => a - b);
        const quadradoMaior = lados[2] ** 2;
        const somaQuadrados = lados[0] ** 2 + lados[1] ** 2;

        if (saoIguais(quadradoMaior, somaQuadrados)) {
            mostrarTriangulo("Retângulo", "retangulo.png");
        } else if (quadradoMaior > somaQuadrados) {
            mostrarTriangulo("Obtusângulo", "obtunsangulo.png");
        } else {
            mostrarTriangulo("Acutângulo", "acutangulo.png");
        }
    }
}
