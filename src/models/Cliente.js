
import Usuario from "./Usuario.js";

export default class Cliente extends Usuario {
    constructor(id, nome, email, telefone, cpfCnpj = "", endereco = "") {
        super(id, nome, email);

        this.telefone = telefone;
        this.cpfCnpj = cpfCnpj;
        this.endereco = endereco;
        this.tipo = "Cliente";
    }

    exibirDados() {
        return {
            ...super.exibirDados(),
            telefone: this.telefone,
            cpfCnpj: this.cpfCnpj,
            endereco: this.endereco,
            tipo: this.tipo
        };
    }
}
