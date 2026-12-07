const cartao = document.querySelector("#cartao");
const imagem = document.querySelector("#foto");
const texto = document.querySelector("#text");

cartao.addEventListener("mouseenter", function() {
    imagem.style.display = "block";
    
});

cartao.addEventListener("mouseleave", function() {
    imagem.style.display = "none";
    document.querySelector("#text").innerText = "isso não é profissional";
});
