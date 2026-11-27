
export default class GerenciadorOS {
    constructor() {
        if (GerenciadorOS.instancia) {
            return GerenciadorOS.instancia;
        }

        this.ordens = [];
        this.proximoId = 1;

        GerenciadorOS.instancia = this;
    }

    adicionarOrdem(ordem) {
        this.ordens.push(ordem);

        if (ordem.id >= this.proximoId) {
            this.proximoId = ordem.id + 1;
        }

        return ordem;
    }

    criarId() {
        return this.proximoId++;
    }

    listarOrdens() {
        return this.ordens;
    }

    buscarOrdem(id) {
        return this.ordens.find(
            ordem => ordem.id === Number(id)
        );
    }

    removerOrdem(id) {
        this.ordens = this.ordens.filter(
            ordem => ordem.id !== Number(id)
        );
    }
}
