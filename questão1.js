let entrada = prompt("Digite a nota (0 a 10):");
let nota = parseFloat(entrada);

function classificarNota(nota) {
  if (nota >= 9) {
    return "A";
  } else if (nota >= 7 && nota < 9) {
    return "B";
  } else if (nota >= 5 && nota < 7) {
    return "C";
  } else {
    return "Reprovado";
  }
}



let resultado = classificarNota(nota);
alert("Resultado: " + resultado);