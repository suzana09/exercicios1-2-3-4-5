// exercicio 1-

function ContagemRegressiva(numero){
   for(let i= numero; i>=0;i--)
  {console.log(i);
  }
}
ContagemRegressiva(5);

// exercicio 2-

function MostrarPares(numero){
   for(let i=0;i<=numero; i+=2)
{  console.log(i);
 }
}
 MostrarPares(10);


// exercicio 3-

let senhaCorreta = "1234";

for (let i = 1; i <= 3; i++) {
    let senha = prompt("Digite a senha:");

    if (senha == senhaCorreta) {
        console.log("Acesso permitido!");
        break;
    } else {
        console.log("Senha incorreta!");
    }
}

// exercicio 4

function somarNumeros(numero) {
    let soma = 0;

    for (let i = 1; i <= numero; i++) {
        soma = soma + i;
    }

    return soma;
}

console.log(somarNumeros(5));


//exercicio 5

let saldo = 1000;

for (let i = 1; i <= 3; i++) {
    let saque = Number(prompt("Digite o valor do saque:"));

    if (saque <= saldo) {
        saldo = saldo - saque;
        console.log("Saque realizado");
        console.log("Saldo atual: R$ " + saldo);
    } else {
        console.log("Saldo insuficiente!");
    }
}


 

