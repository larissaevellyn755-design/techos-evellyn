
export default class Usuario {
    constructor(id, nome, email) {
        this.id = id;
        this.nome = nome;
        this.email = email;
    }

    exibirDados() {
        return {
            id: this.id,
            nome: this.nome,
            email: this.email
        };
    }
}
