// ==========================================
// 0. MANIPULAÇÃO DO DOM
// ==========================================

function esperar(tempo) {
    return new Promise(function (resolve) {
        setTimeout(resolve, tempo);
    });
}

// ==========================================
// 1. MANIPULAÇÃO DO DOM
// ==========================================

const titulo = document.querySelector("#titulo-principal");
const campoBusca = document.querySelector("#busca");
const contador = document.querySelector("#contador");
const mensagemBusca = document.querySelector("#mensagem-busca");
const botaoEnviar = document.querySelector("#btn-enviar");
const botaoComprar = document.querySelector("#btn-comprar");
const mensagemCompra = document.querySelector("#mensagem-compra");
const estampas = document.querySelectorAll(".estampa");
const carrinho = document.querySelector("#carrinho");
const listaCarrinho = document.querySelector("#lista-carrinho");
let estampasSelecionadas = [];

console.log(estampas.length);

titulo.textContent = "Loja de roupa";


// ==========================================
// 2. EVENTOS DE CLIQUE E CARRINHO
// ==========================================

function atualizarCarrinho() {

    listaCarrinho.innerHTML = "";

    let quantidadeTotal = 0;
    let precoTotal = 0;

    estampasSelecionadas.forEach(function (item) {

        quantidadeTotal += item.quantidade;

        const precoItem = item.preco * item.quantidade;
        precoTotal += precoItem;

        const li = document.createElement("li");
        li.classList.add("item-carrinho");

        // Nome da estampa
        const nome = document.createElement("span");
        nome.textContent = item.nome;

        // Quantidade
        const quantidade = document.createElement("span");
        quantidade.textContent = item.quantidade;

        // Preço unitário
        const preco = document.createElement("span");
        preco.textContent = "R$ " + item.preco.toFixed(2);

        // Preço total do item
        const totalItem = document.createElement("span");
        totalItem.textContent = "R$ " + precoItem.toFixed(2);

        // Botão para diminuir
        const botaoDiminuir = document.createElement("button");
        botaoDiminuir.textContent = "-";
        botaoDiminuir.type = "button";

        botaoDiminuir.addEventListener("click", function () {

            item.quantidade--;

            if (item.quantidade === 0) {

                estampasSelecionadas = estampasSelecionadas.filter(
                    e => e.nome !== item.nome
                );

                const card = Array.from(estampas).find(
                    e => e.querySelector("h2").textContent === item.nome
                );

                card.classList.remove("selecionada");
                card.querySelector(".btn-estampa").textContent =
                    "Selecionar estampa";
            }

            atualizarCarrinho();

        });

        // Botão para aumentar
        const botaoAumentar = document.createElement("button");
        botaoAumentar.textContent = "+";
        botaoAumentar.type = "button";

        botaoAumentar.addEventListener("click", function () {

            item.quantidade++;
            atualizarCarrinho();

        });

        // Agrupamento dos botões
        const controles = document.createElement("div");
        controles.classList.add("controles-carrinho");

        controles.append(botaoDiminuir, botaoAumentar);

        // Adiciona os elementos à linha
        li.append(nome, quantidade, preco, totalItem, controles);

        listaCarrinho.append(li);

    });

    // Atualiza o contador e o preço geral
    contador.textContent =
        "Unidades: " + quantidadeTotal +
        " | Total: R$ " + precoTotal.toFixed(2);

    // Mostra ou esconde o carrinho
    if (estampasSelecionadas.length > 0) {
        carrinho.classList.remove("escondido");
    } else {
        carrinho.classList.add("escondido");
    }

}


// ==========================================
// 3. SELEÇÃO DAS ESTAMPAS
// ==========================================

estampas.forEach(function (estampa) {

    const botao = estampa.querySelector(".btn-estampa");
    const nomeEstampa = estampa.querySelector("h2").textContent;
    const precoEstampa = Number(
    estampa.querySelector(".preco").textContent
);

// Formata o preço na tela
estampa.querySelector(".preco").textContent =
    precoEstampa.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
});

    botao.addEventListener("click", function () {

        const item = estampasSelecionadas.find(
            e => e.nome === nomeEstampa
        );

        if (item) {

            item.quantidade++;

        } else {

            estampasSelecionadas.push({
                nome: nomeEstampa,
                quantidade: 1,
                preco: Number(precoEstampa)
            });

        }

        estampa.classList.add("selecionada");
        botao.textContent = "Adicionar outra";
        mensagemCompra.classList.add("escondido");
        atualizarCarrinho();

    });

});


// ==========================================
// 4. EVENTO INPUT (BUSCA)
// ==========================================

campoBusca.addEventListener("input", function (event) {

    const textoDigitado = event.target.value.toLowerCase();

    let resultadosEncontrados = 0;

    estampas.forEach(function (estampa) {

        const nomeEstampa = estampa.querySelector("h2")
            .textContent.toLowerCase();

        const encontrou = nomeEstampa.includes(textoDigitado);

        if (encontrou) {

            estampa.classList.remove("escondido");
            resultadosEncontrados++;

        } else {

            estampa.classList.add("escondido");

        }

    });

    if (textoDigitado !== "" && resultadosEncontrados === 0) {
        mensagemBusca.classList.remove("escondido");
    } else {
        mensagemBusca.classList.add("escondido");
    }

});



// ==========================================
// 5. FORMULÁRIO E REGEX
// ==========================================

const formulario = document.querySelector("#meu-formulario");
const campoNome = document.querySelector("#name");
const campoEmail = document.querySelector("#email");
const campoCep = document.querySelector("#cep");

const mensagemFormulario = document.querySelector("#mensagem-formulario");

formulario.addEventListener("submit", async function (event) {

    event.preventDefault();

    const nome = campoNome.value;
    const email = campoEmail.value;
    const cep = campoCep.value;

    // Validação do CEP
    const padraoCep = /^[0-9]{5}-[0-9]{3}$/;

    if (!padraoCep.test(cep)) {
        alert("CEP inválido! Use o formato 12345-678");
        return;
    }

    // Desativa o botão
    botaoEnviar.textContent = "Processando...";
    botaoEnviar.disabled = true;

    // Mensagem de processamento
    mensagemFormulario.textContent = "Enviando formulário...";
    mensagemFormulario.classList.remove("escondido");

    // Simula 3 segundos de envio
    await esperar(3000);

    // Mensagem de sucesso
    mensagemFormulario.textContent =
        "Obrigado pelo contato, " + nome + "!";

    mensagemFormulario.classList.add("ativo");

    // Limpa os campos
    formulario.reset();

    // Reativa o botão
    botaoEnviar.textContent = "Enviar";
    botaoEnviar.disabled = false;

    console.log("Nome: " + nome);
    console.log("Email: " + email);
    console.log("CEP: " + cep);

    console.log("Formulário validado com sucesso!");

    // Aguarda mais 2 segundos para esconder a mensagem
    await esperar(2000);

    mensagemFormulario.classList.add("escondido");

});

// ==========================================
// 6. CONSUMO DE API EXTERNA
// ==========================================

const listaClientes = document.querySelector("#lista-clientes");
const mensagemClientes = document.querySelector("#mensagem-clientes");

async function buscarClientes() {

    try {

        mensagemClientes.textContent = "Buscando clientes...";

        // Simula 2 segundos de carregamento
        await esperar(2000);

        const resposta = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!resposta.ok) {
            throw new Error("Erro ao buscar clientes");
        }

        const clientes = await resposta.json();

        const primeirosClientes = clientes.slice(0, 4);

        listaClientes.innerHTML = "";

        primeirosClientes.forEach(function (cliente) {

            const card = document.createElement("div");
            card.classList.add("card-cliente");

            const nome = document.createElement("h3");
            nome.textContent = cliente.name;

            card.append(nome);
            listaClientes.append(card);

        });

        mensagemClientes.textContent =
            "Clientes carregados com sucesso!";

    } catch (erro) {

        console.error("Erro na API:", erro);

        mensagemClientes.textContent =
            "Não foi possível carregar os clientes. Verifique sua conexão com a internet e tente novamente.";

    }

}

buscarClientes();

// ==========================================
// 7. FINALIZAR COMPRA
// ==========================================

botaoComprar.addEventListener("click", function () {

    if (estampasSelecionadas.length === 0) {
        return;
    }

    // Mostra mensagem de compra realizada
    mensagemCompra.textContent = "Compra realizada com sucesso! Obrigado pela preferência.";

    mensagemCompra.classList.remove("escondido");
    mensagemCompra.classList.add("ativo");

    // Limpa as estampas selecionadas
    estampasSelecionadas = [];

    // Reseta os botões e os cards das estampas
    estampas.forEach(function (estampa) {

        estampa.classList.remove("selecionada");

        const botao = estampa.querySelector(".btn-estampa");

        botao.textContent = "Selecionar estampa";

    });

    // Atualiza o carrinho
    atualizarCarrinho();

});