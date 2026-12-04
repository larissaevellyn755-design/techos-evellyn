
import Cliente from "./Cliente.js";
import Tecnico from "./Tecnico.js";

export default class UsuarioFactory {
    static criarUsuario(tipo, dados) {
        switch (tipo.toLowerCase()) {
            case "cliente":
                return new Cliente(
                    dados.id,
                    dados.nome,
                    dados.email,
                    dados.telefone,
                    dados.cpfCnpj,
                    dados.endereco
                );

            case "tecnico":
                return new Tecnico(
                    dados.id,
                    dados.nome,
                    dados.email,
                    dados.especialidade
                );

            default:
                throw new Error("Tipo de usuário inválido.");
        }
    }
}
