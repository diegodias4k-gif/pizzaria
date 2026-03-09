const numeroWhatsApp = "5527996134111";

let carrinho = [];

const carrinhoLista = document.getElementById("carrinhoLista");
const totalCarrinho = document.getElementById("totalCarrinho");
const quantidadeCarrinho = document.getElementById("quantidadeCarrinho");

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function adicionarAoCarrinho(nome, preco) {
  const itemExistente = carrinho.find(item => item.nome === nome);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      nome: nome,
      preco: Number(preco),
      quantidade: 1
    });
  }

  renderizarCarrinho();
}

function aumentarQuantidade(index) {
  carrinho[index].quantidade += 1;
  renderizarCarrinho();
}

function diminuirQuantidade(index) {
  if (carrinho[index].quantidade > 1) {
    carrinho[index].quantidade -= 1;
  } else {
    carrinho.splice(index, 1);
  }

  renderizarCarrinho();
}

function removerDoCarrinho(index) {
  carrinho.splice(index, 1);
  renderizarCarrinho();
}

function renderizarCarrinho() {
  if (carrinho.length === 0) {
    carrinhoLista.innerHTML = `<p class="vazio">Seu carrinho está vazio.</p>`;
    quantidadeCarrinho.textContent = "0 item(s)";
    totalCarrinho.textContent = "R$ 0,00";
    return;
  }

  carrinhoLista.innerHTML = carrinho.map((item, index) => `
    <div class="item-carrinho">
      <div class="item-topo">
        <div class="item-info">
          <strong>${item.nome}</strong>
          <small>${formatarPreco(item.preco)} cada</small>
        </div>
        <button class="btn-remover" onclick="removerDoCarrinho(${index})">Remover</button>
      </div>

      <div class="controles-carrinho">
        <div class="quantidade-box">
          <button class="btn-quantidade" onclick="diminuirQuantidade(${index})">-</button>
          <span class="quantidade-numero">${item.quantidade}</span>
          <button class="btn-quantidade" onclick="aumentarQuantidade(${index})">+</button>
        </div>

        <strong>${formatarPreco(item.preco * item.quantidade)}</strong>
      </div>
    </div>
  `).join("");

  const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  const total = carrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);

  quantidadeCarrinho.textContent = `${totalItens} item(s)`;
  totalCarrinho.textContent = formatarPreco(total);
}

function finalizarPedido() {
  const nome = document.getElementById("nomeCliente").value.trim();
  const endereco = document.getElementById("enderecoCliente").value.trim();

  if (carrinho.length === 0) {
    alert("Adicione pelo menos uma pizza no carrinho.");
    return;
  }

  if (!nome) {
    alert("Digite seu nome.");
    return;
  }

  if (!endereco) {
    alert("Digite seu endereço.");
    return;
  }

  let mensagem = `Olá, QPizza!\n\n`;
  mensagem += `Nome: ${nome}\n`;
  mensagem += `Endereço: ${endereco}\n\n`;
  mensagem += `Pedido:\n`;

  carrinho.forEach((item, index) => {
    const subtotal = item.preco * item.quantidade;
    mensagem += `${index + 1}. ${item.nome} | Quantidade: ${item.quantidade} | Subtotal: ${formatarPreco(subtotal)}\n`;
  });

  const total = carrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);
  mensagem += `\nTotal: ${formatarPreco(total)}`;

  const link = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
  window.open(link, "_blank");
}

renderizarCarrinho();