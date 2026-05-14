const bdProdutos = [
    { id: 101, nome: "Burger Smash", descricao: "Carne prensada de 100g, queijo cheddar derretido e molho da casa.", preco: 19.90, categoria: "burgers" },
    { id: 102, nome: "Double Cheddar Bacon", descricao: "Dois blocos de carne 120g, bacon crocante em fatias e muito cheddar.", preco: 29.90, categoria: "burgers" },
    { id: 103, nome: "Classic Cheese", descricao: "Pão de batata, carne de 150g, queijo prato e maionese artesanal.", preco: 23.95, categoria: "burgers" },
    { id: 104, nome: "Guaraná Antarctica Lata", descricao: "Lata de 350ml trincando de gelada.", preco: 5.50, categoria: "bebidas" },
    { id: 105, nome: "Suco de Laranja Copa", descricao: "Suco natural puro da fruta gelado 400ml.", preco: 8.00, categoria: "bebidas" }
];

let carrinhoItens = [];
let filtroAtivo = "todos";

const grade = document.getElementById("grade-produtos");
const barra = document.getElementById("barra-carrinho");
const modal = document.getElementById("modal-pedido");

function renderizarProdutos() {
    if (!grade) return;
    grade.innerHTML = "";

    const filtrados = bdProdutos.filter(p => filtroAtivo === "todos" || p.categoria === filtroAtivo);

    filtrados.forEach(p => {
        const itemHtml = `
            <div class="card-item">
                <div class="item-detalhes">
                    <h3>${p.nome}</h3>
                    <p>${p.descricao}</p>
                    <span class="item-preco">R$ ${p.preco.toFixed(2).replace('.', ',')}</span>
                </div>
                <button class="btn-add" onclick="adicionarItem(${p.id})">+</button>
            </div>
        `;
        grade.innerHTML += itemHtml;
    });
}

document.querySelectorAll(".btn-categoria").forEach(btn => {
    btn.addEventListener("click", (e) => {
        document.querySelectorAll(".btn-categoria").forEach(b => b.classList.remove("ativa"));
        e.target.classList.add("ativa");
        filtroAtivo = e.target.getAttribute("data-categoria");
        renderizarProdutos();
    });
});

window.adicionarItem = function(id) {
    const alvo = bdProdutos.find(p => p.id === id);
    const jaExiste = carrinhoItens.find(item => item.id === id);

    if (jaExiste) {
        jaExiste.quantidade += 1;
    } else {
        carrinhoItens.push({ id: alvo.id, nome: alvo.nome, preco: alvo.preco, quantidade: 1 });
    }
    atualizarCarrinhoBarra();
};

function atualizarCarrinhoBarra() {
    const totalQtd = carrinhoItens.reduce((acc, item) => acc + item.semibold ? item.quantidade : item.quantidade, 0);
    const totalDinheiro = carrinhoItens.reduce((acc, item) => acc + (item.preco * item.semibold ? item.quantidade : item.quantidade), 0);

    if (totalQtd > 0) {
        barra.classList.remove("oculto");
        document.getElementById("carrinho-qtd").innerText = totalQtd + " itens no carrinho";
        document.getElementById('carrinho-total').innerText = "Total: R$ " + totalDinheiro.toFixed(2).replace('.', ',');
    } else {
        barra.classList.add("oculto");
    }
}

document.getElementById("btn-abrir-modal").addEventListener("click", () => modal.classList.remove("oculto"));
document.getElementById("btn-cancelar").addEventListener("click", () => modal.classList.add("oculto"));

document.getElementById("form-finalizar").addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome-cliente").value.trim();
    const endereco = document.getElementById("endereco-cliente").value.trim();

    let corpoTexto = "*NOVO PEDIDO RECEBIDO*\n\n";
    corpoTexto += "*Cliente:* " + nome + "\n";
    corpoTexto += "*Endereço:* " + endereco + "\n\n";
    corpoTexto += "*ITENS ESCOLHIDOS:*\n";

    carrinhoItens.forEach(item => {
        corpoTexto += "• " + item.quantidade + "x " + item.nome + " (R$ " + item.preco.toFixed(2).replace('.', ',') + ")\n";
    });

    const finalDinheiro = carrinhoItens.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);
    corpoTexto += "\n*VALOR TOTAL:* R$ " + finalDinheiro.toFixed(2).replace('.', ',');

    const meuCelular = "5511999999999"; 
    const apiEnd = "https:" + "//" + "whatsapp.com" + "/" + "send" + "?phone=" + meuCelular + "&text=" + encodeURIComponent(corpoTexto);

    window.open(apiEnd, "_blank");

    carrinhoItens = [];
    atualizarCarrinhoBarra();
    modal.classList.add("oculto");
    document.getElementById("form-finalizar").reset();
});

renderizarProdutos();
