// Simulação para adicionar itens ao pedido
// Seleciona todos os botões que possuem a classe "categoria"

const botoesAdicionar = document.querySelectorAll('.adicionar');

//seleciona a lista onde os itens do pedido serão exibidos
const listPedido = document.getElementById('lista-pedido');

//seleciona o elemento que exibirá o valor total do pedido
const totalElemento = document.getElementById('total');

//cria a variavel que amarzena o valor total dos pedidos
let total = 0;

//percorre todos os botões em class "Adicionar" e adiciona um evento de clique em cada um deles
botoesAdicionar.forEach((botao) => {
    botao.addEventListener("click", () =>{
        //Obtém o elemento pai do botão (card do produto)
        const produto = botao.parentElement;


        //Obtém o nome do produto a partir do texto dentro da tag <h3>
        const nome = produto.querySelector("h3").textContent;
        

        //Obtém o preço do produto, removendo o texto 'R$'
        const preco = parseFloat(produto.querySelector('.preco').textContent.replace("R$",""));


        //cria um item de Lista <li> para adicionar o produto ao pedido
        const itemPedido = document.createElement('li');
        itemPedido.textContent = `${nome} - R$ ${preco.toFixed(2)}`;

        //adiciona o item criado a lista de pedido
        listPedido.appendChild(itemPedido);

        //atualiza o total da compra somando o preço do novo item
        total += preco;

        //atualiza o texto do elemento que exibe o total do pedido
        totalElemento.textContent = `Total: R$ ${total.toFixed(2)}`;
    })
});

const botaoFinalizarPedido = document.getElementById("finalizar-pedido");

botaoFinalizarPedido.addEventListener("click", () => {

alert("pedido finalizado!\N " + totalElemento.textContent);
listPedido.innerHTML = "";
total = 0;
totalElemento.textContent = `total: R$ ${Total.toFixed(2)}`;
});