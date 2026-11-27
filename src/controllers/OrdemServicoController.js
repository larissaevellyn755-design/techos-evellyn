
import UsuarioFactory from "../models/UsuarioFactory.js";
import OrdemServico from "../models/OrdemServico.js";
import GerenciadorOS from "../models/GerenciadorOS.js";

export default class OrdemServicoController {
    constructor() {
        this.gerenciador = new GerenciadorOS();
    }

    criarOrdem(dados) {
        const cliente = UsuarioFactory.criarUsuario(
            "cliente",
            dados.cliente
        );

        const tecnico = UsuarioFactory.criarUsuario(
            "tecnico",
            dados.tecnico
        );

        const id = this.gerenciador.criarId();

        const ordem = new OrdemServico(
            id,
            cliente,
            tecnico,
            dados.descricao
        );

        return this.gerenciador.adicionarOrdem(ordem);
    }

    listarOrdens() {
        return this.gerenciador.listarOrdens();
    }

    buscarOrdem(id) {
        return this.gerenciador.buscarOrdem(Number(id));
    }

    editarOrdem(id, dados) {
        const ordem = this.buscarOrdem(id);

        if (!ordem) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        if (
            !dados.cliente ||
            !dados.tecnico ||
            !dados.descricao
        ) {
            throw new Error("Preencha todos os dados da ordem.");
        }

        const cliente = UsuarioFactory.criarUsuario(
            "cliente",
            dados.cliente
        );

        const tecnico = UsuarioFactory.criarUsuario(
            "tecnico",
            dados.tecnico
        );

        ordem.cliente = cliente;
        ordem.tecnico = tecnico;
        ordem.descricao = dados.descricao;

        return ordem;
    }

    atualizarStatus(id, novoStatus) {
        const ordem = this.buscarOrdem(id);

        if (!ordem) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        ordem.atualizarStatus(novoStatus);

        return ordem;
    }

    excluirOrdem(id) {
        const ordem = this.buscarOrdem(id);

        if (!ordem) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        this.gerenciador.removerOrdem(Number(id));

        return true;
    }
}
