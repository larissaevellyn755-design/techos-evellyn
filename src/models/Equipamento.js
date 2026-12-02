
export default class Equipamento {
    constructor(id, clienteId, tipo, marca, modelo, numeroSerie) {
        this.id = id;
        this.clienteId = Number(clienteId);
        this.tipo = tipo;
        this.marca = marca;
        this.modelo = modelo;
        this.numeroSerie = numeroSerie;
        this.dataCadastro = new Date();
    }

    exibirDados() {
        return {
            id: this.id,
            clienteId: this.clienteId,
            tipo: this.tipo,
            marca: this.marca,
            modelo: this.modelo,
            numeroSerie: this.numeroSerie,
            dataCadastro: this.dataCadastro
        };
    }
}
