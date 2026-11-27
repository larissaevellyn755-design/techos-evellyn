import OrdemServicoController from "../../src/controllers/OrdemServicoController.js";
import StatusBadge from "../../src/views/componentes/StatusBadge.js";
import UserCard from "../../src/views/componentes/UserCard.js";
/* =====================================
   INICIALIZAÇÃO
===================================== */

const controller = new OrdemServicoController();

const formulario = document.getElementById("formOrdem");
const tabela = document.getElementById("tabelaOrdens");
const areaUsuarios = document.getElementById("listaUsuarios");

const campoPesquisa = document.getElementById("pesquisaOrdem");
const filtroStatus = document.getElementById("filtroStatus");

const painelEdicao = document.getElementById("painelEdicao");
const formularioEdicao = document.getElementById("formEdicao");
const botaoCancelarEdicao = document.getElementById("cancelarEdicao");

const modalExcluir = document.getElementById("modalExcluir");
const botaoCancelarExclusao = document.getElementById("cancelarExclusao");
const botaoConfirmarExclusao = document.getElementById("confirmarExclusao");

const modalDetalhes = document.getElementById("modalDetalhes");
const conteudoDetalhes = document.getElementById("conteudoDetalhes");
const botaoFecharDetalhes = document.getElementById("fecharDetalhes");

const CHAVE_ORDENS = "techos_ordens";
const CHAVE_USUARIOS = "techos_usuarios";

const usuariosCadastrados = new Map();

let ordemSelecionadaParaExcluir = null;

/* =====================================
   NOTIFICAÇÕES TOASTIFY
===================================== */

function mostrarNotificacao(titulo, mensagem, tipo = "sucesso") {
    Toastify({
        text: `${tipo === "erro" ? "⚠️" : "✓"} ${titulo}: ${mensagem}`,
        duration: 3500,
        gravity: "top",
        position: "right",
        close: true,
        stopOnFocus: true,

        style: {
            background: tipo === "erro"
                ? "linear-gradient(to right, #7F1D1D, #B91C1C)"
                : "linear-gradient(to right, #14532D, #16A34A)",

            color: "#F0FDF4",
            border: "1px solid #4ADE80",
            borderRadius: "10px",
            fontFamily: "Arial, sans-serif",
            fontWeight: "600"
        }
    }).showToast();
}

/* =====================================
   SALVAR DADOS
===================================== */

function salvarDados() {
    try {
        const ordens = controller.listarOrdens().map(ordem => ({
            id: ordem.id,

            cliente: {
                id: ordem.cliente.id,
                nome: ordem.cliente.nome,
                email: ordem.cliente.email,
                telefone: ordem.cliente.telefone
            },

            tecnico: {
                id: ordem.tecnico.id,
                nome: ordem.tecnico.nome,
                email: ordem.tecnico.email,
                especialidade: ordem.tecnico.especialidade
            },

            descricao: ordem.descricao,
            status: ordem.status,
            dataCriacao: ordem.dataCriacao
        }));

        localStorage.setItem(
            CHAVE_ORDENS,
            JSON.stringify(ordens)
        );

        localStorage.setItem(
            CHAVE_USUARIOS,
            JSON.stringify(Array.from(usuariosCadastrados.entries()))
        );

        return true;

    } catch (erro) {
        console.error("Erro ao salvar dados:", erro);

        mostrarNotificacao(
            "Erro ao salvar",
            "Não foi possível salvar os dados neste navegador.",
            "erro"
        );

        return false;
    }
}

/* =====================================
   CARREGAR DADOS
===================================== */

function carregarDados() {
    try {
        const usuariosSalvos = JSON.parse(
            localStorage.getItem(CHAVE_USUARIOS) || "[]"
        );

        const ordensSalvas = JSON.parse(
            localStorage.getItem(CHAVE_ORDENS) || "[]"
        );

        if (
            !Array.isArray(usuariosSalvos) ||
            !Array.isArray(ordensSalvas)
        ) {
            throw new Error("Os dados salvos estão em formato inválido.");
        }

        // Recupera os usuários cadastrados.

        usuariosSalvos.forEach(item => {
            if (Array.isArray(item) && item.length === 2) {
                usuariosCadastrados.set(item[0], item[1]);
            }
        });

        // Recupera as ordens de serviço.

        ordensSalvas.forEach(dados => {
            if (
                !dados.cliente ||
                !dados.tecnico ||
                !dados.descricao
            ) {
                return;
            }

            const ordem = controller.criarOrdem({
                cliente: dados.cliente,
                tecnico: dados.tecnico,
                descricao: dados.descricao
            });

            // Restaura o ID original.

            if (dados.id !== undefined && dados.id !== null) {
                ordem.id = Number(dados.id);

                controller.gerenciador.proximoId = Math.max(
                    controller.gerenciador.proximoId,
                    ordem.id + 1
                );
            }

            // Restaura a data.

            if (dados.dataCriacao) {
                ordem.dataCriacao = new Date(dados.dataCriacao);
            }

            // Restaura o status.

            if (dados.status && dados.status !== "ABERTA") {
                ordem.atualizarStatus(dados.status);
            }

            // Garante que os usuários apareçam na listagem.

            usuariosCadastrados.set(
                `cliente-${ordem.cliente.id}`,
                {
                    ...ordem.cliente.exibirDados(),
                    tipo: "Cliente"
                }
            );

            usuariosCadastrados.set(
                `tecnico-${ordem.tecnico.id}`,
                {
                    ...ordem.tecnico.exibirDados(),
                    tipo: "Técnico"
                }
            );
        });

        console.log("Dados recuperados com sucesso!");
        console.log("Ordens recuperadas:", controller.listarOrdens().length);

    } catch (erro) {
        console.error("Erro ao carregar dados:", erro);

        mostrarNotificacao(
            "Erro ao carregar",
            "Não foi possível recuperar os dados salvos.",
            "erro"
        );
    }
}

/* =====================================
   INDICADORES
===================================== */

function atualizarIndicadores() {
    const ordens = controller.listarOrdens();

    document.getElementById("totalOrdens").textContent = ordens.length;

    document.getElementById("ordensAbertas").textContent =
        ordens.filter(ordem => ordem.status === "ABERTA").length;

    document.getElementById("ordensAndamento").textContent =
        ordens.filter(ordem => ordem.status === "EM ANDAMENTO").length;

    document.getElementById("ordensConcluidas").textContent =
        ordens.filter(ordem => ordem.status === "CONCLUÍDA").length;
}

/* =====================================
   ABRIR FORMULÁRIO DE EDIÇÃO
===================================== */

function abrirFormularioEdicao(id) {
    const ordem = controller.buscarOrdem(id);

    if (!ordem) {
        mostrarNotificacao(
            "Ordem não encontrada",
            "Não foi possível localizar essa ordem de serviço.",
            "erro"
        );

        return;
    }

    document.getElementById("edicaoId").value = ordem.id;

    document.getElementById("edicaoClienteNome").value =
        ordem.cliente.nome;

    document.getElementById("edicaoClienteEmail").value =
        ordem.cliente.email;

    document.getElementById("edicaoClienteTelefone").value =
        ordem.cliente.telefone;

    document.getElementById("edicaoTecnicoNome").value =
        ordem.tecnico.nome;

    document.getElementById("edicaoTecnicoEmail").value =
        ordem.tecnico.email;

    document.getElementById("edicaoTecnicoEspecialidade").value =
        ordem.tecnico.especialidade;

    document.getElementById("edicaoDescricao").value =
        ordem.descricao;

    painelEdicao.hidden = false;

    painelEdicao.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    document.getElementById("edicaoClienteNome").focus();
}

/* =====================================
   CANCELAR EDIÇÃO
===================================== */

function cancelarEdicao() {
    formularioEdicao.reset();
    painelEdicao.hidden = true;
}

botaoCancelarEdicao.addEventListener("click", cancelarEdicao);

/* =====================================
   SALVAR EDIÇÃO
===================================== */

formularioEdicao.addEventListener("submit", evento => {
    evento.preventDefault();

    try {
        const id = Number(
            document.getElementById("edicaoId").value
        );

        const ordemAtual = controller.buscarOrdem(id);

        if (!ordemAtual) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        const dadosCliente = {
            id: ordemAtual.cliente.id,
            nome: document.getElementById("edicaoClienteNome").value.trim(),
            email: document.getElementById("edicaoClienteEmail").value.trim(),
            telefone: document.getElementById("edicaoClienteTelefone").value.trim()
        };

        const dadosTecnico = {
            id: ordemAtual.tecnico.id,
            nome: document.getElementById("edicaoTecnicoNome").value.trim(),
            email: document.getElementById("edicaoTecnicoEmail").value.trim(),
            especialidade: document.getElementById("edicaoTecnicoEspecialidade").value.trim()
        };

        const descricao = document.getElementById("edicaoDescricao").value.trim();

        if (
            !dadosCliente.nome ||
            !dadosCliente.email ||
            !dadosCliente.telefone ||
            !dadosTecnico.nome ||
            !dadosTecnico.email ||
            !dadosTecnico.especialidade ||
            !descricao
        ) {
            mostrarNotificacao(
                "Campos obrigatórios",
                "Preencha todos os campos antes de salvar.",
                "erro"
            );

            return;
        }

        controller.editarOrdem(id, {
            cliente: dadosCliente,
            tecnico: dadosTecnico,
            descricao
        });

        usuariosCadastrados.set(
            `cliente-${dadosCliente.id}`,
            {
                ...dadosCliente,
                tipo: "Cliente"
            }
        );

        usuariosCadastrados.set(
            `tecnico-${dadosTecnico.id}`,
            {
                ...dadosTecnico,
                tipo: "Técnico"
            }
        );

        const salvou = salvarDados();

        cancelarEdicao();

        renderizarOrdens();
        atualizarIndicadores();
        renderizarUsuarios();

        if (salvou) {
            mostrarNotificacao(
                "Alterações salvas!",
                `Ordem #${id} atualizada com sucesso.`
            );
        }

    } catch (erro) {
        mostrarNotificacao(
            "Erro ao editar",
            erro.message,
            "erro"
        );
    }
});

/* =====================================
   DETALHES DA ORDEM
===================================== */

function adicionarInformacaoDetalhe(rotulo, valor) {
    const item = document.createElement("div");
    item.className = "detalhe-item";

    const titulo = document.createElement("strong");
    titulo.textContent = rotulo;

    const texto = document.createElement("span");
    texto.textContent = valor || "Não informado";

    item.appendChild(titulo);
    item.appendChild(texto);

    conteudoDetalhes.appendChild(item);
}

function abrirModalDetalhes(id) {
    const ordem = controller.buscarOrdem(id);

    if (!ordem) {
        mostrarNotificacao(
            "Ordem não encontrada",
            "Não foi possível localizar essa ordem de serviço.",
            "erro"
        );

        return;
    }

    conteudoDetalhes.innerHTML = "";

    const dataCriacao = ordem.dataCriacao
        ? new Date(ordem.dataCriacao).toLocaleString("pt-BR")
        : "Não informada";

    adicionarInformacaoDetalhe("Número da ordem", `#${ordem.id}`);
    adicionarInformacaoDetalhe("Cliente", ordem.cliente.nome);
    adicionarInformacaoDetalhe("E-mail do cliente", ordem.cliente.email);
    adicionarInformacaoDetalhe("Telefone do cliente", ordem.cliente.telefone);
    adicionarInformacaoDetalhe("Técnico responsável", ordem.tecnico.nome);
    adicionarInformacaoDetalhe("E-mail do técnico", ordem.tecnico.email);

    adicionarInformacaoDetalhe(
        "Especialidade do técnico",
        ordem.tecnico.especialidade
    );

    adicionarInformacaoDetalhe("Descrição do serviço", ordem.descricao);
    adicionarInformacaoDetalhe("Status atual", ordem.status);
    adicionarInformacaoDetalhe("Data de criação", dataCriacao);

    modalDetalhes.classList.add("ativo");
    botaoFecharDetalhes.focus();
}

function fecharModalDetalhes() {
    modalDetalhes.classList.remove("ativo");
}

botaoFecharDetalhes.addEventListener("click", fecharModalDetalhes);

modalDetalhes.addEventListener("click", evento => {
    if (evento.target === modalDetalhes) {
        fecharModalDetalhes();
    }
});

/* =====================================
   PESQUISAR E FILTRAR ORDENS
===================================== */

function renderizarOrdens() {
    const ordens = controller.listarOrdens();

    const pesquisa = campoPesquisa
        ? campoPesquisa.value.trim().toLocaleLowerCase("pt-BR")
        : "";

    const statusSelecionado = filtroStatus
        ? filtroStatus.value
        : "TODOS";

    const ordensFiltradas = ordens.filter(ordem => {
        const texto = [
            ordem.id,
            ordem.cliente.nome,
            ordem.tecnico.nome,
            ordem.descricao,
            ordem.status
        ].join(" ").toLocaleLowerCase("pt-BR");

        const correspondePesquisa = texto.includes(pesquisa);

        const correspondeStatus =
            statusSelecionado === "TODOS" ||
            ordem.status === statusSelecionado;

        return correspondePesquisa && correspondeStatus;
    });

    tabela.innerHTML = "";

    const mensagemTabela = document.getElementById("mensagemTabela");

    if (mensagemTabela) {
        mensagemTabela.style.display =
            ordensFiltradas.length === 0 ? "block" : "none";

        mensagemTabela.textContent = ordens.length === 0
            ? "Nenhuma ordem de serviço cadastrada."
            : "Nenhuma ordem encontrada com esses filtros.";
    }

    ordensFiltradas.forEach(ordem => {
        const linha = document.createElement("tr");

        const dados = [
            ordem.id,
            ordem.cliente.nome,
            ordem.tecnico.nome,
            ordem.descricao
        ];

        dados.forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        const celulaStatus = document.createElement("td");
        celulaStatus.appendChild(StatusBadge(ordem.status));
        linha.appendChild(celulaStatus);

        const celulaAcoes = document.createElement("td");

        // DETALHES

        const botaoDetalhes = document.createElement("button");
        botaoDetalhes.type = "button";
        botaoDetalhes.className = "botao-detalhes-linha";
        botaoDetalhes.textContent = "Detalhes";

        botaoDetalhes.addEventListener("click", () => {
            abrirModalDetalhes(ordem.id);
        });

        // EDITAR

        const botaoEditar = document.createElement("button");
        botaoEditar.type = "button";
        botaoEditar.className = "botao-editar-linha";
        botaoEditar.textContent = "Editar";

        botaoEditar.addEventListener("click", () => {
            abrirFormularioEdicao(ordem.id);
        });

        // STATUS

        const botaoStatus = document.createElement("button");
        botaoStatus.type = "button";
        botaoStatus.className = "botao-status";

        botaoStatus.textContent =
            ordem.status === "CONCLUÍDA"
                ? "Concluída"
                : "Avançar status";

        botaoStatus.disabled = ordem.status === "CONCLUÍDA";

        botaoStatus.addEventListener("click", () => {
            try {
                if (ordem.status === "ABERTA") {
                    controller.atualizarStatus(
                        ordem.id,
                        "EM ANDAMENTO"
                    );

                } else if (ordem.status === "EM ANDAMENTO") {
                    controller.atualizarStatus(
                        ordem.id,
                        "CONCLUÍDA"
                    );
                }

                salvarDados();
                renderizarOrdens();
                atualizarIndicadores();

                mostrarNotificacao(
                    "Status atualizado!",
                    `Ordem #${ordem.id} atualizada com sucesso.`
                );

            } catch (erro) {
                mostrarNotificacao(
                    "Erro",
                    erro.message,
                    "erro"
                );
            }
        });

        // EXCLUIR

        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.className = "botao-excluir-linha";
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", () => {
            abrirModalExclusao(ordem.id);
        });

        celulaAcoes.appendChild(botaoDetalhes);
        celulaAcoes.appendChild(botaoEditar);
        celulaAcoes.appendChild(botaoStatus);
        celulaAcoes.appendChild(botaoExcluir);

        linha.appendChild(celulaAcoes);
        tabela.appendChild(linha);
    });
}

/* =====================================
   EVENTOS DE PESQUISA E FILTRO
===================================== */

if (campoPesquisa) {
    campoPesquisa.addEventListener("input", renderizarOrdens);
}

if (filtroStatus) {
    filtroStatus.addEventListener("change", renderizarOrdens);
}

/* =====================================
   LISTAR CLIENTES E TÉCNICOS
===================================== */

function renderizarUsuarios() {
    areaUsuarios.innerHTML = "";

    const usuarios = Array.from(usuariosCadastrados.values());

    const mensagemUsuarios = document.getElementById("mensagemUsuarios");

    if (mensagemUsuarios) {
        mensagemUsuarios.style.display =
            usuarios.length === 0 ? "block" : "none";
    }

    usuarios.forEach(usuario => {
        areaUsuarios.appendChild(UserCard(usuario));
    });
}

/* =====================================
   MODAL DE EXCLUSÃO
===================================== */

function abrirModalExclusao(id) {
    ordemSelecionadaParaExcluir = id;

    modalExcluir.classList.add("ativo");

    botaoCancelarExclusao.focus();
}

function fecharModalExclusao() {
    modalExcluir.classList.remove("ativo");

    ordemSelecionadaParaExcluir = null;
}

botaoCancelarExclusao.addEventListener("click", fecharModalExclusao);

botaoConfirmarExclusao.addEventListener("click", () => {
    if (ordemSelecionadaParaExcluir === null) {
        return;
    }

    const id = ordemSelecionadaParaExcluir;

    try {
        controller.excluirOrdem(id);

        fecharModalExclusao();

        const salvou = salvarDados();

        renderizarOrdens();
        atualizarIndicadores();
        renderizarUsuarios();

        if (salvou) {
            mostrarNotificacao(
                "Ordem excluída!",
                `A ordem #${id} foi removida com sucesso.`
            );
        }

    } catch (erro) {
        fecharModalExclusao();

        mostrarNotificacao(
            "Erro ao excluir",
            erro.message,
            "erro"
        );
    }
});

modalExcluir.addEventListener("click", evento => {
    if (evento.target === modalExcluir) {
        fecharModalExclusao();
    }
});

/* =====================================
   TECLA ESCAPE
===================================== */

document.addEventListener("keydown", evento => {
    if (
        evento.key === "Escape" &&
        modalExcluir.classList.contains("ativo")
    ) {
        fecharModalExclusao();
    }

    if (
        evento.key === "Escape" &&
        modalDetalhes.classList.contains("ativo")
    ) {
        fecharModalDetalhes();
    }

    if (
        evento.key === "Escape" &&
        !painelEdicao.hidden
    ) {
        cancelarEdicao();
    }
});

/* =====================================
   CADASTRAR ORDEM
===================================== */

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    try {
        const dadosCliente = {
            id: Date.now(),
            nome: document.getElementById("clienteNome").value.trim(),
            email: document.getElementById("clienteEmail").value.trim(),
            telefone: document.getElementById("clienteTelefone").value.trim()
        };

        const dadosTecnico = {
            id: Date.now() + 1,
            nome: document.getElementById("tecnicoNome").value.trim(),
            email: document.getElementById("tecnicoEmail").value.trim(),
            especialidade: document.getElementById("tecnicoEspecialidade").value.trim()
        };

        const descricao = document.getElementById("descricao").value.trim();

        if (
            !dadosCliente.nome ||
            !dadosCliente.email ||
            !dadosCliente.telefone ||
            !dadosTecnico.nome ||
            !dadosTecnico.email ||
            !dadosTecnico.especialidade ||
            !descricao
        ) {
            mostrarNotificacao(
                "Campos obrigatórios",
                "Preencha todos os campos antes de cadastrar.",
                "erro"
            );

            return;
        }

        const ordem = controller.criarOrdem({
            cliente: dadosCliente,
            tecnico: dadosTecnico,
            descricao
        });

        usuariosCadastrados.set(
            `cliente-${dadosCliente.id}`,
            {
                ...dadosCliente,
                tipo: "Cliente"
            }
        );

        usuariosCadastrados.set(
            `tecnico-${dadosTecnico.id}`,
            {
                ...dadosTecnico,
                tipo: "Técnico"
            }
        );

        const salvou = salvarDados();

        formulario.reset();

        renderizarOrdens();
        atualizarIndicadores();
        renderizarUsuarios();

        if (salvou) {
            mostrarNotificacao(
                "Cadastro realizado!",
                `Ordem #${ordem.id} cadastrada e salva com sucesso.`
            );
        }

    } catch (erro) {
        console.error("Erro no cadastro:", erro);

        mostrarNotificacao(
            "Erro no cadastro",
            erro.message,
            "erro"
        );
    }
});

/* =====================================
   INICIAR SISTEMA
===================================== */

carregarDados();

renderizarOrdens();
atualizarIndicadores();
renderizarUsuarios();

console.log("TechOS iniciado com sucesso!");
