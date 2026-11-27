
export default class OrdemServico {
    constructor(id, cliente, tecnico, descricao, dataCriacao = new Date()) {
        if (!cliente || !tecnico) {
            throw new Error("A ordem precisa de cliente e técnico.");
        }

        this.id = id;
        this.cliente = cliente;
        this.tecnico = tecnico;
        this.descricao = descricao;
        this.status = "ABERTA";
        this.dataCriacao = new Date(dataCriacao);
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
    }

    exibirDados() {
        return {
            id: this.id,
            cliente: this.cliente.nome,
            tecnico: this.tecnico.nome,
            descricao: this.descricao,
            status: this.status,
            dataCriacao: this.dataCriacao
        };
    }
}
