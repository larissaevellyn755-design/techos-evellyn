
export default class GerenciadorUsuarios {
    constructor() {
        if (GerenciadorUsuarios.instancia) {
            return GerenciadorUsuarios.instancia;
        }

        this.clientes = [];
        this.tecnicos = [];

        this.proximoIdCliente = 1;
        this.proximoIdTecnico = 1;

        GerenciadorUsuarios.instancia = this;
    }

    // CLIENTES

    criarIdCliente() {
        return this.proximoIdCliente++;
    }

    adicionarCliente(cliente) {
        this.clientes.push(cliente);
        return cliente;
    }

    listarClientes() {
        return this.clientes;
    }

    buscarCliente(id) {
        return this.clientes.find(
            cliente => cliente.id === Number(id)
        );
    }

    // TÉCNICOS

    criarIdTecnico() {
        return this.proximoIdTecnico++;
    }

    adicionarTecnico(tecnico) {
        this.tecnicos.push(tecnico);
        return tecnico;
    }

    listarTecnicos() {
        return this.tecnicos;
    }

    buscarTecnico(id) {
        return this.tecnicos.find(
            tecnico => tecnico.id === Number(id)
        );
    }
}
