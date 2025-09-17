let cardapio = 4
let pedido;
switch (cardapio){
    case 1:
        pedido= "Pizza";
        break;

        case 2:
            pedido = "Hamburguer";
                break;
               case 3:
                pedido = "Salada";
                break;

                case 4:
                    pedido = "Refrigerante";
                    break;
}

console.log("Cardapio  - Pizza   -   Hamburguer  -   Salada -   Refrigerante ")
if(cardapio  >  4  || op <1){
    console.log("Voce ainda nao escolheu!")
}else{
    console.log("voce escolheu" + pedido)
}

//Atividade 2 Cinema

let ingresso = 20;
let estudante = true;
let idade = 90;
let idoso = idade >= 60 ? true : false;
let nome = "Thomas";

if (idade <=12){
    console.log("Preço do ingresso: Gratuito")
}else if (estudante) {
    console.log("Preço do ingresso" + (ingresso/2))
}else if (idoso){
    console.log("Preço do ingresso" + (ingresso * 0.7))
} else {
    console.log("Preço do ingresso" + ingresso)
}

// Atividade 3 idade pra votar

let idadeVoto = 17;

if(idadeVoto < 16) {
    console.log("Não pode votar!")
}else if (idadeVoto == 16 || idadeVoto == 17 || idadeVoto >= 70) {
    console.log("voto opcional!")
}else {
    console.log("Voto obrigatorio")
}

