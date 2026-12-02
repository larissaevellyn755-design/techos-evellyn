/* =========================================
   TECHOS - SISTEMA DE ORDENS DE SERVIÇO
   Integração com API REST
   Tema: Preto e Verde
========================================= */

const API = "http://localhost:3000/api";

let clientes = [];
let tecnicos = [];
let equipamentos = [];
let ordens = [];

let ordemSelecionadaParaExcluir = null;

/* =========================================
   ELEMENTOS E NOTIFICAÇÕES
========================================= */

function elemento(id) {
    return document.getElementById(id);
}

function escapar(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function notificar(mensagem, tipo = "sucesso") {
    const aviso = document.createElement("div");

    aviso.textContent = mensagem;

    Object.assign(aviso.style, {
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: "99999",
        padding: "15px 22px",
        borderRadius: "10px",
        background: tipo === "erro" ? "#dc2626" : "#16a34a",
        color: "#ffffff",
        fontWeight: "bold",
        boxShadow: "0 5px 20px rgba(0,0,0,.3)",
        maxWidth: "350px"
    });

    document.body.appendChild(aviso);

    setTimeout(() => aviso.remove(), 3500);
}

/* =========================================
   REQUISIÇÕES À API
========================================= */

async function requisicaoAPI(endpoint, metodo = "GET", dados = null) {
    const configuracao = {
        method: metodo,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (dados !== null) {
        configuracao.body = JSON.stringify(dados);
    }

    const resposta = await fetch(`${API}${endpoint}`, configuracao);

    let resultado;

    try {
        resultado = await resposta.json();
    } catch {
        throw new Error("A API retornou uma resposta inválida.");
    }

    if (!resposta.ok || resultado.sucesso === false) {
        throw new Error(resultado.mensagem || "Erro na comunicação com a API.");
    }

    return resultado.dados;
}

/* =========================================
   NAVEGAÇÃO
========================================= */

function configurarNavegacao() {
    document.querySelectorAll(".nav-link").forEach(botao => {
        botao.addEventListener("click", () => {
            const destino = botao.dataset.secao;

            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("ativo");
            });

            document.querySelectorAll(".secao").forEach(secao => {
                secao.classList.remove("ativa");
            });

            botao.classList.add("ativo");

            const secaoDestino = elemento(destino);

            if (secaoDestino) {
                secaoDestino.classList.add("ativa");
            }

            if (destino === "ordens") {
                renderizarOrdens();
            }
        });
    });
}

/* =========================================
   CLIENTES
========================================= */

async function carregarClientes() {
    clientes = await requisicaoAPI("/usuarios/clientes");

    renderizarClientes();
    preencherSeletoresClientes();
}

function renderizarClientes() {
    const lista = elemento("listaClientes");

    if (!lista) return;

    if (clientes.length === 0) {
        lista.innerHTML = "<p>Nenhum cliente cadastrado.</p>";
        return;
    }

    lista.innerHTML = clientes.map(cliente => `
        <article class="card-usuario">
            <h3>${escapar(cliente.nome)}</h3>
            <p><strong>CPF/CNPJ:</strong> ${escapar(cliente.cpfCnpj)}</p>
            <p><strong>E-mail:</strong> ${escapar(cliente.email)}</p>
            <p><strong>Telefone:</strong> ${escapar(cliente.telefone)}</p>
            <p><strong>Endereço:</strong> ${escapar(cliente.endereco)}</p>
        </article>
    `).join("");
}

function preencherSeletoresClientes() {
    const seletores = [
        "equipamentoCliente",
        "ordemCliente",
        "edicaoCliente"
    ];

    seletores.forEach(id => {
        const select = elemento(id);

        if (!select) return;

        const valorAnterior = select.value;

        select.innerHTML = `
            <option value="">Selecione um cliente</option>
            ${clientes.map(cliente => `
                <option value="${cliente.id}">
                    ${escapar(cliente.nome)}
                </option>
            `).join("")}
        `;

        if (clientes.some(cliente => String(cliente.id) === valorAnterior)) {
            select.value = valorAnterior;
        }
    });
}

async function cadastrarCliente(evento) {
    evento.preventDefault();

    const dados = {
        nome: elemento("clienteNome").value.trim(),
        cpfCnpj: elemento("clienteCpfCnpj").value.trim(),
        telefone: elemento("clienteTelefone").value.trim(),
        email: elemento("clienteEmail").value.trim(),
        endereco: elemento("clienteEndereco").value.trim()
    };

    try {
        await requisicaoAPI("/usuarios/clientes", "POST", dados);

        elemento("formCliente").reset();

        await carregarClientes();

        notificar("Cliente cadastrado com sucesso!");
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

/* =========================================
   TÉCNICOS
========================================= */

async function carregarTecnicos() {
    tecnicos = await requisicaoAPI("/usuarios/tecnicos");

    renderizarTecnicos();
    preencherSeletoresTecnicos();
}

function renderizarTecnicos() {
    const lista = elemento("listaTecnicos");

    if (!lista) return;

    if (tecnicos.length === 0) {
        lista.innerHTML = "<p>Nenhum técnico cadastrado.</p>";
        return;
    }

    lista.innerHTML = tecnicos.map(tecnico => `
        <article class="card-usuario">
            <h3>${escapar(tecnico.nome)}</h3>
            <p><strong>E-mail:</strong> ${escapar(tecnico.email)}</p>
            <p><strong>Especialidade:</strong> ${escapar(tecnico.especialidade)}</p>
        </article>
    `).join("");
}

function preencherSeletoresTecnicos() {
    const seletores = [
        "ordemTecnico",
        "edicaoTecnico"
    ];

    seletores.forEach(id => {
        const select = elemento(id);

        if (!select) return;

        const valorAnterior = select.value;

        select.innerHTML = `
            <option value="">Selecione um técnico</option>
            ${tecnicos.map(tecnico => `
                <option value="${tecnico.id}">
                    ${escapar(tecnico.nome)}
                </option>
            `).join("")}
        `;

        if (tecnicos.some(tecnico => String(tecnico.id) === valorAnterior)) {
            select.value = valorAnterior;
        }
    });
}

async function cadastrarTecnico(evento) {
    evento.preventDefault();

    const dados = {
        nome: elemento("tecnicoNome").value.trim(),
        email: elemento("tecnicoEmail").value.trim(),
        especialidade: elemento("tecnicoEspecialidade").value.trim()
    };

    try {
        await requisicaoAPI("/usuarios/tecnicos", "POST", dados);

        elemento("formTecnico").reset();

        await carregarTecnicos();

        notificar("Técnico cadastrado com sucesso!");
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

/* =========================================
   EQUIPAMENTOS
========================================= */

async function carregarEquipamentos() {
    equipamentos = await requisicaoAPI("/equipamentos");

    renderizarEquipamentos();
}

function renderizarEquipamentos() {
    const lista = elemento("listaEquipamentos");

    if (!lista) return;

    if (equipamentos.length === 0) {
        lista.innerHTML = "<p>Nenhum equipamento cadastrado.</p>";
        return;
    }

    lista.innerHTML = equipamentos.map(equipamento => {
        const cliente = clientes.find(
            item => Number(item.id) === Number(equipamento.clienteId)
        );

        return `
            <article class="card-usuario">
                <h3>${escapar(equipamento.tipo)}</h3>
                <p><strong>Marca:</strong> ${escapar(equipamento.marca)}</p>
                <p><strong>Modelo:</strong> ${escapar(equipamento.modelo)}</p>
                <p><strong>Série:</strong> ${escapar(equipamento.numeroSerie)}</p>
                <p><strong>Cliente:</strong> ${escapar(cliente?.nome || "Não encontrado")}</p>
            </article>
        `;
    }).join("");
}

function preencherEquipamentos(clienteId, seletorId) {
    const select = elemento(seletorId);

    if (!select) return;

    const equipamentosDoCliente = equipamentos.filter(
        equipamento => Number(equipamento.clienteId) === Number(clienteId)
    );

    select.innerHTML = `
        <option value="">Selecione um equipamento</option>
        ${equipamentosDoCliente.map(equipamento => `
            <option value="${equipamento.id}">
                ${escapar(equipamento.tipo)} - ${escapar(equipamento.marca)}
                ${escapar(equipamento.modelo)}
            </option>
        `).join("")}
    `;

    select.disabled = equipamentosDoCliente.length === 0;

    if (equipamentosDoCliente.length === 0) {
        select.innerHTML = `
            <option value="">Nenhum equipamento para este cliente</option>
        `;
    }
}

async function cadastrarEquipamento(evento) {
    evento.preventDefault();

    const dados = {
        clienteId: Number(elemento("equipamentoCliente").value),
        tipo: elemento("equipamentoTipo").value.trim(),
        marca: elemento("equipamentoMarca").value.trim(),
        modelo: elemento("equipamentoModelo").value.trim(),
        numeroSerie: elemento("equipamentoSerie").value.trim()
    };

    try {
        await requisicaoAPI("/equipamentos", "POST", dados);

        elemento("formEquipamento").reset();

        await carregarEquipamentos();

        notificar("Equipamento cadastrado com sucesso!");
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

/* =========================================
   ORDENS DE SERVIÇO
========================================= */

async function carregarOrdens() {
    ordens = await requisicaoAPI("/os");

    renderizarOrdens();
    atualizarIndicadores();
}

function nomeCliente(ordem) {
    return ordem.cliente?.nome || "Cliente não informado";
}

function nomeTecnico(ordem) {
    return ordem.tecnico?.nome || "Técnico não informado";
}

function nomeEquipamento(ordem) {
    const equipamento = ordem.equipamento;

    if (!equipamento) return "Não informado";

    return `${equipamento.tipo || ""} ${equipamento.marca || ""} ${equipamento.modelo || ""}`.trim();
}

function classeStatus(status) {
    if (status === "CONCLUÍDA") return "status-concluida";
    if (status === "EM ANDAMENTO") return "status-andamento";

    return "status-aberta";
}

function atualizarIndicadores() {
    const total = ordens.length;

    const abertas = ordens.filter(
        ordem => ordem.status === "ABERTA"
    ).length;

    const andamento = ordens.filter(
        ordem => ordem.status === "EM ANDAMENTO"
    ).length;

    const concluidas = ordens.filter(
        ordem => ordem.status === "CONCLUÍDA"
    ).length;

    elemento("totalOrdens").textContent = total;
    elemento("ordensAbertas").textContent = abertas;
    elemento("ordensAndamento").textContent = andamento;
    elemento("ordensConcluidas").textContent = concluidas;
}

function renderizarOrdens() {
    const tabela = elemento("tabelaOrdens");

    if (!tabela) return;

    const pesquisa = elemento("pesquisaOrdem").value.toLowerCase().trim();
    const filtro = elemento("filtroStatus").value;

    const filtradas = ordens.filter(ordem => {
        const texto = [
            ordem.id,
            nomeCliente(ordem),
            nomeTecnico(ordem),
            nomeEquipamento(ordem),
            ordem.descricao
        ].join(" ").toLowerCase();

        const correspondePesquisa = texto.includes(pesquisa);
        const correspondeStatus = !filtro || ordem.status === filtro;

        return correspondePesquisa && correspondeStatus;
    });

    if (filtradas.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="7">Nenhuma ordem encontrada.</td>
            </tr>
        `;

        elemento("mensagemTabela").textContent = "";
        return;
    }

    elemento("mensagemTabela").textContent = "";

    tabela.innerHTML = filtradas.map(ordem => `
        <tr>
            <td>#${escapar(ordem.id)}</td>

            <td>${escapar(nomeCliente(ordem))}</td>

            <td>${escapar(nomeEquipamento(ordem))}</td>

            <td>${escapar(nomeTecnico(ordem))}</td>

            <td>${escapar(ordem.prioridade || "NORMAL")}</td>

            <td>
                <span class="status-badge ${classeStatus(ordem.status)}">
                    ${escapar(ordem.status)}
                </span>
            </td>

            <td>
                <div class="acoes-tabela">
                    <button type="button" data-acao="detalhes"
                        data-id="${ordem.id}">Detalhes</button>

                    <button type="button" data-acao="editar"
                        data-id="${ordem.id}">Editar</button>

                    <button type="button" data-acao="status"
                        data-id="${ordem.id}">Avançar</button>

                    <button type="button" data-acao="excluir"
                        data-id="${ordem.id}">Excluir</button>
                </div>
            </td>
        </tr>
    `).join("");
}

async function cadastrarOrdem(evento) {
    evento.preventDefault();

    const dados = {
        clienteId: Number(elemento("ordemCliente").value),
        equipamentoId: Number(elemento("ordemEquipamento").value),
        tecnicoId: Number(elemento("ordemTecnico").value),
        prioridade: elemento("ordemPrioridade").value,
        valor: Number(elemento("ordemValor").value),
        descricao: elemento("ordemDescricao").value.trim()
    };

    try {
        await requisicaoAPI("/os", "POST", dados);

        elemento("formOrdem").reset();

        elemento("ordemEquipamento").innerHTML = `
            <option value="">Selecione primeiro um cliente</option>
        `;

        elemento("ordemEquipamento").disabled = true;

        await carregarOrdens();

        notificar("Ordem de serviço criada com sucesso!");

        abrirSecao("ordens");
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

/* =========================================
   ATUALIZAÇÃO DE STATUS
========================================= */

async function avancarStatus(id) {
    const ordem = ordens.find(item => Number(item.id) === Number(id));

    if (!ordem) return;

    let novoStatus;

    if (ordem.status === "ABERTA") {
        novoStatus = "EM ANDAMENTO";
    } else if (ordem.status === "EM ANDAMENTO") {
        novoStatus = "CONCLUÍDA";
    } else {
        notificar("Esta ordem já foi concluída.", "erro");
        return;
    }

    try {
        await requisicaoAPI(`/os/${id}`, "PUT", {
            status: novoStatus
        });

        await carregarOrdens();

        notificar(`Ordem atualizada para ${novoStatus}!`);
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

/* =========================================
   EDIÇÃO DE ORDEM
========================================= */

function abrirEdicao(id) {
    const ordem = ordens.find(item => Number(item.id) === Number(id));

    if (!ordem) return;

    elemento("edicaoId").value = ordem.id;
    elemento("edicaoCliente").value = ordem.cliente.id;

    preencherEquipamentos(
        ordem.cliente.id,
        "edicaoEquipamento"
    );

    elemento("edicaoEquipamento").value = ordem.equipamento.id;
    elemento("edicaoTecnico").value = ordem.tecnico.id;
    elemento("edicaoPrioridade").value = ordem.prioridade || "NORMAL";
    elemento("edicaoValor").value = ordem.valor ?? 0;
    elemento("edicaoDescricao").value = ordem.descricao || "";

    elemento("modalEdicao").classList.add("aberto");
}

async function salvarEdicao(evento) {
    evento.preventDefault();

    const id = elemento("edicaoId").value;

    const dados = {
        clienteId: Number(elemento("edicaoCliente").value),
        equipamentoId: Number(elemento("edicaoEquipamento").value),
        tecnicoId: Number(elemento("edicaoTecnico").value),
        prioridade: elemento("edicaoPrioridade").value,
        valor: Number(elemento("edicaoValor").value),
        descricao: elemento("edicaoDescricao").value.trim()
    };

    try {
        await requisicaoAPI(`/os/${id}`, "PUT", dados);

        elemento("modalEdicao").classList.remove("aberto");

        await carregarOrdens();

        notificar("Ordem editada com sucesso!");
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

/* =========================================
   DETALHES E HISTÓRICO
========================================= */

function abrirDetalhes(id) {
    const ordem = ordens.find(item => Number(item.id) === Number(id));

    if (!ordem) return;

    const historico = Array.isArray(ordem.historico)
        ? ordem.historico
        : [];

    elemento("conteudoDetalhes").innerHTML = `
        <div class="detalhes-ordem">
            <h3>Ordem #${escapar(ordem.id)}</h3>

            <p><strong>Cliente:</strong> ${escapar(nomeCliente(ordem))}</p>
            <p><strong>Técnico:</strong> ${escapar(nomeTecnico(ordem))}</p>
            <p><strong>Equipamento:</strong> ${escapar(nomeEquipamento(ordem))}</p>
            <p><strong>Prioridade:</strong> ${escapar(ordem.prioridade)}</p>
            <p><strong>Valor:</strong> R$ ${Number(ordem.valor || 0).toFixed(2)}</p>
            <p><strong>Status:</strong> ${escapar(ordem.status)}</p>
            <p><strong>Defeito relatado:</strong> ${escapar(ordem.defeitoRelatado || ordem.descricao)}</p>

            <hr>

            <h3>Diagnóstico</h3>
            <p>${escapar(ordem.diagnostico || "Ainda não informado.")}</p>

            <textarea id="novoDiagnostico"
                placeholder="Digite o diagnóstico..."></textarea>

            <button type="button"
                data-acao="diagnostico"
                data-id="${ordem.id}">
                Salvar diagnóstico
            </button>

            <hr>

            <h3>Solução aplicada</h3>
            <p>${escapar(ordem.solucaoAplicada || "Ainda não informada.")}</p>

            <textarea id="novaSolucao"
                placeholder="Descreva a solução aplicada..."></textarea>

            <button type="button"
                data-acao="solucao"
                data-id="${ordem.id}">
                Salvar solução
            </button>

            <hr>

            <h3>Histórico da ordem</h3>

            ${historico.length ? historico.map(item => `
                <div class="item-historico">
                    <p>${escapar(item.descricao)}</p>
                    <small>
                        ${item.data ? escapar(new Date(item.data).toLocaleString("pt-BR")) : ""}
                    </small>
                </div>
            `).join("") : "<p>Sem histórico registrado.</p>"}
        </div>
    `;

    elemento("modalDetalhes").classList.add("aberto");
}

async function salvarDiagnostico(id) {
    const diagnostico = elemento("novoDiagnostico").value.trim();

    if (!diagnostico) {
        notificar("Informe o diagnóstico.", "erro");
        return;
    }

    try {
        await requisicaoAPI(`/os/${id}/diagnostico`, "PATCH", {
            diagnostico
        });

        await carregarOrdens();
        abrirDetalhes(id);

        notificar("Diagnóstico atualizado!");
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

async function salvarSolucao(id) {
    const solucao = elemento("novaSolucao").value.trim();

    if (!solucao) {
        notificar("Informe a solução aplicada.", "erro");
        return;
    }

    try {
        await requisicaoAPI(`/os/${id}/solucao`, "PATCH", {
            solucao
        });

        await carregarOrdens();
        abrirDetalhes(id);

        notificar("Solução atualizada!");
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

/* =========================================
   EXCLUSÃO DE ORDEM
========================================= */

function solicitarExclusao(id) {
    ordemSelecionadaParaExcluir = id;

    elemento("modalExcluir").classList.add("aberto");
}

async function confirmarExclusao() {
    if (!ordemSelecionadaParaExcluir) return;

    try {
        await requisicaoAPI(
            `/os/${ordemSelecionadaParaExcluir}`,
            "DELETE"
        );

        elemento("modalExcluir").classList.remove("aberto");

        ordemSelecionadaParaExcluir = null;

        await carregarOrdens();

        notificar("Ordem excluída com sucesso!");
    } catch (erro) {
        notificar(erro.message, "erro");
    }
}

/* =========================================
   ABRIR SEÇÕES
========================================= */

function abrirSecao(id) {
    document.querySelectorAll(".nav-link").forEach(botao => {
        botao.classList.toggle(
            "ativo",
            botao.dataset.secao === id
        );
    });

    document.querySelectorAll(".secao").forEach(secao => {
        secao.classList.toggle("ativa", secao.id === id);
    });
}

/* =========================================
   EVENTOS
========================================= */

function configurarEventos() {
    elemento("formCliente").addEventListener(
        "submit",
        cadastrarCliente
    );

    elemento("formTecnico").addEventListener(
        "submit",
        cadastrarTecnico
    );

    elemento("formEquipamento").addEventListener(
        "submit",
        cadastrarEquipamento
    );

    elemento("formOrdem").addEventListener(
        "submit",
        cadastrarOrdem
    );

    elemento("formEdicao").addEventListener(
        "submit",
        salvarEdicao
    );

    elemento("pesquisaOrdem").addEventListener(
        "input",
        renderizarOrdens
    );

    elemento("filtroStatus").addEventListener(
        "change",
        renderizarOrdens
    );

    elemento("ordemCliente").addEventListener("change", evento => {
        preencherEquipamentos(
            evento.target.value,
            "ordemEquipamento"
        );
    });

    elemento("edicaoCliente").addEventListener("change", evento => {
        preencherEquipamentos(
            evento.target.value,
            "edicaoEquipamento"
        );
    });

    elemento("tabelaOrdens").addEventListener("click", evento => {
        const botao = evento.target.closest("[data-acao]");

        if (!botao) return;

        const id = Number(botao.dataset.id);
        const acao = botao.dataset.acao;

        if (acao === "detalhes") abrirDetalhes(id);
        if (acao === "editar") abrirEdicao(id);
        if (acao === "status") avancarStatus(id);
        if (acao === "excluir") solicitarExclusao(id);
    });

    elemento("conteudoDetalhes").addEventListener("click", evento => {
        const botao = evento.target.closest("[data-acao]");

        if (!botao) return;

        const id = Number(botao.dataset.id);

        if (botao.dataset.acao === "diagnostico") {
            salvarDiagnostico(id);
        }

        if (botao.dataset.acao === "solucao") {
            salvarSolucao(id);
        }
    });

    elemento("confirmarExclusao").addEventListener(
        "click",
        confirmarExclusao
    );

    elemento("cancelarExclusao").addEventListener("click", () => {
        elemento("modalExcluir").classList.remove("aberto");
        ordemSelecionadaParaExcluir = null;
    });

    elemento("fecharDetalhes").addEventListener("click", () => {
        elemento("modalDetalhes").classList.remove("aberto");
    });

    elemento("fecharEdicao").addEventListener("click", () => {
        elemento("modalEdicao").classList.remove("aberto");
    });

    elemento("cancelarEdicao")?.addEventListener("click", () => {
        elemento("modalEdicao").classList.remove("aberto");
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") {
            document.querySelectorAll(".modal.aberto").forEach(modal => {
                modal.classList.remove("aberto");
            });
        }
    });
}

/* =========================================
   INICIALIZAÇÃO
========================================= */

async function iniciarSistema() {
    configurarNavegacao();
    configurarEventos();

    try {
        await carregarClientes();
        await carregarTecnicos();
        await carregarEquipamentos();
        await carregarOrdens();

        notificar("TechOS conectado à API com sucesso!");
    } catch (erro) {
        console.error("Erro ao iniciar o TechOS:", erro);

        notificar(
            "Não foi possível carregar os dados. Verifique se a API está ligada.",
            "erro"
        );
    }
}

iniciarSistema();