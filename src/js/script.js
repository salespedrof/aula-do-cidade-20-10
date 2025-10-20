// FUNÇÃO TROCAR
function trocar(cor){
    document.body.style.background=cor;
}

// Função slide show

// declarando um array de imagens

let imagens=[
    "src/assets/imagem1.jpg",
    "src/assets/imagem2.jpg",
    "src/assets/imagem3.jpg"
];

// Declarando variaveis

let i=0;
let tempo =5000; //milisegundos

// função
function slideShow(){
    document.getElementById("image").src=imagens[i];
    i++;
    if(i==imagens.length){
        i=0;
    }
    setTimeout(slideShow,tempo)
}
slideShow();
