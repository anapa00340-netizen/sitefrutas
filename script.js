// seleciona o campo de pesquisa
const inputPesquisa = document.querySelector(".search-text"); // É uma função que procura um elemento no HTML(queryS.)

// seleciona todos os cards
const cards = document.querySelectorAll(".card");

inputPesquisa.addEventListener("keyup", function () { // Quando o usuário soltar uma tecla no input, execute o código que está aqui dentro.
    const textoDigitado = inputPesquisa.value.toLowerCase();

    cards.forEach(card => { // forEach - para cada card 
        const nomeFruta = card.querySelector("p").textContent.toLowerCase(); // textCont - pega po texto dentro da tag

        if (nomeFruta.includes(textoDigitado)) {
            card.style.display = "block"; // aparece a fruta para o usúario
        } else {
            card.style.display = "none"; // não aparece  a fruta
        }
    });
});
