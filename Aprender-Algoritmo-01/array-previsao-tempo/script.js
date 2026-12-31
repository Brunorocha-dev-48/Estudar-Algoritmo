
// ARRAY DENSO

let previsaoDensa = [
    { dia: "Segunda", clima: "Sol", imagem: "sol.png" },
    { dia: "Terça", clima: "Nublado", imagem: "nublado.png" },
    { dia: "Quarta", clima: "Chuva", imagem: "chuva.png" },
    { dia: "Quinta", clima: "Tempestade", imagem: "tempestade.png" },
    { dia: "Sexta", clima: "Sol", imagem: "sol.png" },
    { dia: "Sábado", clima: "Sol", imagem: "sol.png" }
    
];


// ARRAY ESPARSO

let previsaoEsparsa = [];

previsaoEsparsa[0] = {
    dia: "Segunda",
    clima: "Sol",
    imagem: "sol.png"
};

previsaoEsparsa[2] = {
    dia: "Quarta",
    clima: "Chuva",
    imagem: "chuva.png"
};

previsaoEsparsa[4] = {
    dia: "Sexta",
    clima: "Tempestade",
    imagem: "tempestade.png"
};
previsaoEsparsa.length = 6;


// FUNÇÃO PARA MOSTRAR A PREVISÃO

function mostrarPrevisao(array, elemento) {

    let resultado = "";

    for (let i = 0; i < array.length; i++) {

        if (array[i]) {

            resultado += `
                <div class="dia">
                    <h3>${array[i].dia}</h3>

                    <img src="./imagem/${array[i].imagem}" alt="${array[i].clima}">

                    <p>${array[i].clima}</p>
                </div>
            `;

        } else {

            resultado += `
                <div class="sem-previsao">
                    <strong>Dia ${i + 1}</strong>
                    <p>Sem previsão</p>
                </div>
            `;

        }
    }

    document.getElementById(elemento).innerHTML = resultado;
}


// EXIBIR OS ARRAYS NA PÁGINA

mostrarPrevisao(previsaoDensa, "denso");

mostrarPrevisao(previsaoEsparsa, "esparso");
