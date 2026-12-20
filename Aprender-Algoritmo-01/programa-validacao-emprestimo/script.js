function analisarEmprestimo() {

    let renda = Number(document.getElementById("renda").value);
    let nomeLimpo = document.getElementById("nomeLimpo").value;
    let fiador = document.getElementById("fiador").value;

    let resultado = document.getElementById("resultado");

    // Primeira regra: os parênteses definem que "nome limpo OU fiador" é resolvido primeiro
    if (renda >= 3000 && (nomeLimpo == "true" || fiador == "true")) {

        resultado.innerText = "Empréstimo aprovado!";
        resultado.className = "aprovado";

    // Segunda regra: renda entre 1500 e 2999 e com fiador
    } else if (renda >= 1500 && renda < 3000 && fiador == "true") {

        resultado.innerText = "Empréstimo aprovado com limite reduzido!";
        resultado.className = "limitado";

    // Nenhuma das regras anteriores foi satisfeita
    } else {

        resultado.innerText = "Empréstimo negado!";
        resultado.className = "negado";

    }

}
