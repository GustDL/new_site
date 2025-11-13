// Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, a partir de sua altura, 
// em metros, e peso, em quilogramas, que serão recebidos como parâmetro.

function calcularIMC(kilos, altura) {
    altura = altura / 100;
    let calculo = kilos / (altura * altura);
    console.log(calculo);
};

// calcularIMC(Number(prompt('')), 
// Number(prompt(''))
// );


// Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.
function fatorial(n) {
    let result = n;
    while (n > 1) {
        n--;
        result *= n;
        console.log(result);
    };
    
};

// fatorial(7);

/* function calcularFatorial(numero) {
  if (numero === 0 || numero === 1) {
    return 1;
  }

  let fatorial = 1;
  for (let i = 2; i <= numero; i++) {
    fatorial *= i;
  }

  return fatorial;
}

// Exemplo de uso
let numero = 5;
let resultado = calcularFatorial(numero);
console.log(`O fatorial de ${numero} é ${resultado}`);*/

// Crie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. 
// Para isso, considere a cotação do dólar igual a R$4,80.
function cambio(dolar) {
    let real = dolar * 4.80;
    return real.toFixed(2);
};

// let valor = cambio(parseFloat(prompt('quanto isso custa?')));

/*function converterDolarParaReal(valorEmDolar) {
  let cotacaoDolar = 4.80;
  let valorEmReais = valorEmDolar * cotacaoDolar;
  return valorEmReais.toFixed(2);
}

// Exemplo de uso
let valorEmDolar = 50;
let valorEmReais = converterDolarParaReal(valorEmDolar);
console.log(`${valorEmDolar} dólares equivalem a R$ ${valorEmReais}`);*/

// Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, 
// utilizando altura e largura que serão dadas como parâmetro.
function retangulo(altura, largura) {
    let area = altura * largura;
    let perimetro = 2 *(altura + largura);

    alert(`A área da sala é ${area}, e o perímetro é ${perimetro}`);
};

// retangulo(Number(prompt('Qual é a altura do chão da sala?')), Number(prompt('E qual é a lagura da sala?')));

// Crie uma função que mostre na tela a área e o perímetro de uma sala circular, 
// utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.
function circulo(r) {
    let pi = 3.14;
    let area = pi * (r**2);
    let perimetro = 2 * pi * r;
    
    alert(`A área da sala é ${area}, e o perímetro é ${perimetro}`);
};

// circulo(Number(prompt('qual é o raio da sala?')));

/*function calcularAreaPerimetroSalaCircular(raio) {
  let area = Math.PI * raio * raio;
  let perimetro = 2 * Math.PI * raio;
  
  console.log(`Área da sala circular: ${area.toFixed(2)} metros quadrados`);
  console.log(`Perímetro da sala circular: ${perimetro.toFixed(2)} metros`);
}

// Exemplo de uso
let raio = 4; // em metros
calcularAreaPerimetroSalaCircular(raio);*/

// Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.
function tabuada(num) {
    for (let i = 1; i <= 10; i++){
        console.log(num * i);
    }
};

tabuada(5);

for (let i = 1; i <= 20; i++){
    console.log(i);
};

/*function mostrarTabuada(numero) {
  for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;
    console.log(`${numero} x ${i} = ${resultado}`);
  }
}

// Exemplo de uso
let numero = 7;
mostrarTabuada(numero);*/
