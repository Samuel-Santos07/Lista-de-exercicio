//Crie uma função que recebe um número (ex: 5) e em seguida utilize loops aninhados
//para desenhar um triângulo de asteriscos no console.
//Exemplo para entrada 3:
//*
//**
//***
let numero = Number(prompt("Digite um número:"));

function desenharTriangulo(numero) {
    for (let i = 1; i <= numero; i++) { 
        let linha = "";

        for (let j = 1; j <= i; j++) {
            linha += "*";
        }

        console.log(linha);
    }
}
desenharTriangulo(numero)
