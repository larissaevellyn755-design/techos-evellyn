
export default class GerenciadorEquipamentos {
    constructor() {
        if (GerenciadorEquipamentos.instancia) {
            return GerenciadorEquipamentos.instancia;
        }

        this.equipamentos = [];
        this.proximoId = 1;

        GerenciadorEquipamentos.instancia = this;
    }

    criarId() {
        return this.proximoId++;
    }

    adicionarEquipamento(equipamento) {
        this.equipamentos.push(equipamento);
        return equipamento;
    }

    listarEquipamentos() {
        return this.equipamentos;
    }

    buscarEquipamento(id) {
        return this.equipamentos.find(
            equipamento => equipamento.id === Number(id)
        );
    }

    listarPorCliente(clienteId) {
        return this.equipamentos.filter(
            equipamento => equipamento.clienteId === Number(clienteId)
        );
    }

    removerEquipamento(id) {
        this.equipamentos = this.equipamentos.filter(
            equipamento => equipamento.id !== Number(id)
        );
    }
}
