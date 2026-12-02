
export default class OrdemServico {
    constructor(
        id,
        cliente,
        tecnico,
        descricao,
        equipamento = null,
        prioridade = "NORMAL",
        valor = 0
    ) {
        if (!cliente) {
            throw new Error("A ordem de serviço precisa de um cliente.");
        }

        if (!tecnico) {
            throw new Error("A ordem de serviço precisa de um técnico.");
        }

        if (!descricao || !descricao.trim()) {
            throw new Error("A ordem de serviço precisa de uma descrição.");
        }

        this.id = id;
        this.cliente = cliente;
        this.tecnico = tecnico;
        this.equipamento = equipamento;

        this.descricao = descricao;
        this.defeitoRelatado = descricao;
        this.prioridade = prioridade;
        this.valor = Number(valor);

        this.status = "ABERTA";
        this.diagnostico = "";
        this.solucaoAplicada = "";

        this.dataCriacao = new Date();

        this.historico = [
            {
                data: new Date(),
                descricao: "Ordem de serviço criada.",
                status: "ABERTA"
            }
        ];
    }

    atualizarStatus(novoStatus) {
        const statusPermitidos = [
            "ABERTA",
            "EM ANDAMENTO",
            "CONCLUÍDA"
        ];

        if (!statusPermitidos.includes(novoStatus)) {
            throw new Error("Status inválido.");
        }

        this.status = novoStatus;

        this.historico.push({
            data: new Date(),
            descricao: `Status alterado para ${novoStatus}.`,
            status: novoStatus
        });

        return this;
    }

    atualizarDiagnostico(diagnostico) {
        this.diagnostico = diagnostico;

        this.historico.push({
            data: new Date(),
            descricao: "Diagnóstico atualizado.",
            status: this.status
        });

        return this;
    }

    atualizarSolucao(solucao) {
        this.solucaoAplicada = solucao;

        this.historico.push({
            data: new Date(),
            descricao: "Solução aplicada atualizada.",
            status: this.status
        });

        return this;
    }
}
