
function calcularIMC() {

    //entrada de dados
    let valorPeso = Number(document.getElementById("peso").value);
    let valorAltura = Number(document.getElementById("altura").value);
    let valorAltura2 = valorAltura * valorAltura;

    //processamento
    let valorFinal = valorPeso / valorAltura2;


    //saida
    let mensagem = '';

    if (valorFinal < 18.5) {
        mensagem = 'Abaixo do peso';
    } else if (valorFinal < 25) {
        mensagem = 'Peso normal';
    } else if (valorFinal < 30) {
        mensagem = 'Sobrepeso';
    } else {
        mensagem = 'obesidade';
    }


    document.getElementById('resultado').textContent =
        `IMC: ${valorFinal.toFixed(2)} (${mensagem})`;


}