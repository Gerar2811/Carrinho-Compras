
let totalCarrinho=0;
document.getElementById('lista-produtos').innerHTML=" ";
document.getElementById('valor-total').innerHTML=" ";



function adicionar(){
    let produto= document.getElementById("produto").value;
    let nomeProduto= produto.split('-')[0];
    let preçoProduto= produto.split('R$')[1];
    let quantidade = document.getElementById("quantidade").value;

    let total= preçoProduto*quantidade;

    produtoNovo(quantidade,nomeProduto,total);

    totalCarrinho = totalCarrinho + total;

    let resultadoCarrinho= document.getElementById('valor-total').innerHTML= `<span class="texto-azul" id="valor-total">R$${totalCarrinho}</span>`;
}

function produtoNovo(quantidade,nomeProduto,total){

    let novoItem= document.getElementById('lista-produtos');
    novoItem.innerHTML = novoItem.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${total}</span>
        </section>`

}

function limpar(){

    document.getElementById('quantidade').value= "";
    document.getElementById('valor-total').innerHTML= "";
    document.getElementById('lista-produtos').innerHTML= "";
    totalCarrinho= 0;
    total= 0;

}