// Criar uma função que exibe "Olá, mundo!" no console.
function hello(){
    console.log("Olá, mundo!");
};
hello();

// Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
function nome(tag){
    console.log(`Olá, ${tag}!`);
};

nome(prompt('Qual é o seu nome?'));

// Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.
function dobro(num) {
    return console.log('O dobro do seu número é ', num * 2);    
}

let double = dobro(prompt('Quer dobrar um número? Fale qual!'));

// Criar uma função que recebe três números como parâmetros e retorna a média deles.
function media(a, b, c) {
    return console.log((a + b + c)/3);    
};

media(4, 7, 2);
media(5, 8, 6);
media(3, 6, 9);

// Criar uma função que recebe dois números como parâmetros e retorna o maior deles.
function encontrarMaior(a, b) {
  return a > b ? a : b;
}

let maiorNumero = encontrarMaior(15, 9);
console.log(maiorNumero);

// function major(d, e) {
//     if (d > e) {
//         console.log('o maior é ', d);
//     } else {
//         console.log('o maior é', e);
//     }
// };

// let maior = major(prompt('digite 2 números'), prompt()); 

// Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo
function quadrado(num) {
    return console.log('O quadrdao do seu número é ', num * num);    
};

let numero = quadrado(prompt('escolha um número!'));
