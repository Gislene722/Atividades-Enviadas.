const prompt = require("prompt-sync")({sigint:true});

let nome = prompt("Informe seu nome: ");//Variável que pede o nome.
console.log("Seja bem vindo(a), ao nosso programa " + nome + ".");

function classificacao() {//Início da estrutura da função.
    let idade = parseInt(prompt("Informe sua idade: "));//Variável que pede a idade.
           if (idade < 5) {//Início das condicionais mediante idade informada.
        console.log(nome + " você está fora da faixa etária.");
    } else if (idade >= 5 && idade <= 7) {
        console.log(nome +  " você está na classificação infantil A.");
    } else if (idade >= 8 && idade <= 10) {
        console.log(nome +  " você está na classificação infantil B.");
    } else if (idade >= 11 && idade <= 13) {
        console.log(nome +  " você está na classificação juvenil A.");
    } else if (idade >= 14 && idade <= 17) {
        console.log(nome +  " você está na classificação juvenil B.");
    } else if (idade >= 18) {
        console.log(nome +  " você está na classificação adulto.");
    }
}//Fim da função classificao.


function calcularMedia() {//Início da estrutura da função.
let not1 = parseFloat(prompt("Informe a primeira nota: "));//Variável que pede as notas.
let not2 = parseFloat(prompt("Informe a segunda nota: "));
let not3 = parseFloat(prompt("Informe a terceira nota: "));

//Validação que garante que o que foi digitado e um número.
if (isNaN(not1) || isNaN(not2) || isNaN(not3)) {
    console.log("Não e possivél executar a operação,digite valores válidos");//Mostra erro na tela.
    return;//Encerra o programa.
}  
 //Mostra as opções de média.
console.log("1 - Média Aritmética");
console.log("2 - Média Ponderada");
console.log("3 - Média Harmônica");

//Solicita a opção de média desejada.
const escolhaMedia = parseInt(prompt("Escolha o tipo de média que deseja:"));
     if (isNaN(escolhaMedia)) {//Validação que garante que o que foi digitado e um número.
    console.log("Não e possivél executar a operação,digite valores válidos");//Mostra erro na tela.
    return;//Encerra o programa.
 }
//Variável da média,onde é declarado os tipo e execução das mesmas.
let media;

       if (escolhaMedia === 1) {//Compara a opção escolhida a média atrelada.
    media = (not1 + not2 + not3) /3;//Calcula média.
    console.log("A média aritmética é: " + media.toFixed(2));//Mostra o resultado no terminal.
} else if (escolhaMedia === 2) {
    media = (not1 * 3 + not2 * 3 + not3 * 4) /10;
    console.log("A média poderada é: " + media.toFixed(2));
} else if (escolhaMedia === 3) {
    if (not1 === 0 || not2 === 0 || not3 === 0) {//Validação que nenhuma nota seja 0.
        console.log("Não e possivél calcular a média harmônica com nota de valor zero.");
        return;
    }
    media = 3 / (1 / not1 + 1 / not2 + 1 / not3);
    console.log("A média harmônica é: " + media.toFixed(2));
} else {
    console.log("A opção digitada é inválida,escolha 1,2 ou 3.");
}
}//Fim da função calcularMedia.


function creditoEspecial(){//Início da estrutura da função.
let saldo = parseFloat(prompt("Informe seu saldo médio do último ano: "));//Variável que pede saldo médio.
let credito;//Variável que irá receber o cálculo do valor do crédito disponível.
         if (saldo >= 0 && saldo <= 200) {//Início das condicionais mediante saldo médio informado.
        console.log("Não existe crédito disponível no momento.");
  } else if (saldo >= 201 && saldo <= 400) {
    credito = (saldo * 20) / 100; //saldo.toFixed(2) e credito.toFixed(2),exibe apenas 2 casas decimais após o . ou ,
    console.log("Seu saldo médio e: " + saldo.toFixed(2) + (" e seu crédito disponível e de: " + credito.toFixed(2)));
  } else if (saldo >= 401 && saldo < 601) {
    credito = (saldo * 30) / 100;
    console.log("Seu saldo médio e: " + saldo.toFixed(2) + (" e seu crédito disponível e de: " + credito.toFixed(2)));
  } else if (saldo >= 601) {
    credito = (saldo * 40) / 100;
    console.log("Seu saldo médio e: " + saldo.toFixed(2) + (" e seu crédito disponível e de: " + credito.toFixed(2)));
  }
}//Fim da função creditoEspecial.


function saldoApagar() {//Início da função.
    let codigo = parseInt(prompt("Informe o código do produto comprado:"));//Variável que solicita o código do produto.
           if (codigo != 5 && codigo != 6 && codigo != 2) {//Condicional que válida que o codigo informado e correto.
            console.log("O código informado e inválido,escolha entre 2,5,6.");//Erroao informar um código inválido.
            return;//Encerra e retorna.
           }
    let quantidade =parseInt(prompt("Informe a quantidade comprada: "));//Variável que pede a quantidade de itens comprados.
    let total;//Variável que recebe e calcula o total a pagar.
           if (codigo === 5) {
        total = (quantidade * 32);
        console.log("O seu saldo a pagar e de: " + total.toFixed(2) + ("."));
    } else if (codigo === 6) {
        total = (quantidade * 45);          //Total.toFixed(2),garante que seja exibido 2 casas decimais.
        console.log("O seu saldo a pagar e de: " + total.toFixed(2) + ("."));
    } else if (codigo === 2) {
        total = (quantidade * 37);
        console.log("O seu saldo a pagar e de: " + total.toFixed(2) + ("."));
    } 
}//Fim da função saldoApagar.


function aumentoDeSalario() {//Início da função.
    let codigo = prompt("Informe o código do seu cargo: ");//Variável que pede o código do cargo.
    let salario = parseFloat(prompt("Informe seu salário: "));//Variável que pede o salário.

           if (codigo == 101) {//Condicionais entre código de cargo e percentual de aumento.
        diferencaSalario = (salario * 0.10);
        novoSalario = (salario + diferencaSalario);
        console.log("O seu antigo salário e " + salario.toFixed(3) + (" seu novo salário e " + novoSalario.toFixed(3) + (" a diferença e de " + diferencaSalario + (" ."))));
    } else if (codigo == 102) {
        diferencaSalario = (salario * 0.20);
        novoSalario = (salario + diferencaSalario);
        console.log("O seu antigo salário e " + salario.toFixed(3) + (" seu novo salário e " + novoSalario.toFixed(3) + (" a diferença e de " + diferencaSalario + (" ."))));
    } else if (codigo == 103) {
        diferencaSalario = (salario * 0.30);
        novoSalario = (salario + diferencaSalario);
        console.log("O seu antigo salário e " + salario.toFixed(3) + (" seu novo salário e " + novoSalario.toFixed(3) + (" a diferença e de " + diferencaSalario + (" ."))));
    } else {
        diferencaSalario = (salario * 0.40);
        novoSalario = (salario + diferencaSalario);
        console.log("O seu antigo salário e " + salario.toFixed(3) + (" seu novo salário e " + novoSalario.toFixed(3) + (" a diferença e de " + diferencaSalario + (" ."))));
    }
}

let opcao;//Variavél associada ao laço do,para escolha do memu de funções.

do {
    console.log(" Funções disponíveis: ");//Titúlo do menu.
    console.log("1 - Classificação de Nadador.");
    console.log("2 - Cálculo de Média.");
    console.log("3 - Crédito Especial.");
    console.log("4 - Saldo a Pagar.");
    console.log("5 - Aumento de Salário.");
    console.log("0 - Sair.");

    opcao = prompt("Escolha uma opção, " + nome + ":");//Variável que solicita a opção ao usúario.

    if (opcao === "1") {//Condicionais da opção escolhida.
        classificacao();
    } else if (opcao === "2") {
        calcularMedia();
    } else if (opcao === "3") {
        creditoEspecial();
    } else if (opcao === "4") {
        saldoApagar();
    } else if (opcao === "5") {
        aumentoDeSalario();
    } else if (opcao !== "0") {
        console.log("Opção inválida. Escolha entre 0 a 5.");
    }
} while (opcao !== "0");//Fim do laço de repetição.

console.log("Até a próxima " + nome + "!");//Saudação final do programa.

