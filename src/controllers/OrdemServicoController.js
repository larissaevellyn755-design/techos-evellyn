
import db from "../database/database.js";
import OrdemServico from "../models/OrdemServico.js";
import UsuarioController from "./UsuarioController.js";
import EquipamentoController from "./EquipamentoController.js";

export default class OrdemServicoController {
    constructor() {
        this.usuarios = new UsuarioController();
        this.equipamentos = new EquipamentoController();
    }

    montarOrdem(id) {
        const dados = db.prepare(`
            SELECT * FROM ordens_servico WHERE id = ?
        `).get(Number(id));

        if (!dados) return null;

        const cliente = this.usuarios.buscarCliente(dados.clienteId);
        const tecnico = this.usuarios.buscarTecnico(dados.tecnicoId);
        const equipamento = this.equipamentos.buscarEquipamento(
            dados.equipamentoId
        );

        const ordem = new OrdemServico(
            dados.id,
            cliente,
            tecnico,
            dados.descricao,
            equipamento,
            dados.prioridade,
            dados.valor
        );

        ordem.status = dados.status;
        ordem.defeitoRelatado = dados.defeitoRelatado;
        ordem.diagnostico = dados.diagnostico;
        ordem.solucaoAplicada = dados.solucaoAplicada;
        ordem.dataCriacao = new Date(dados.dataCriacao);

        ordem.historico = db.prepare(`
            SELECT data, descricao, status
            FROM historico_os
            WHERE ordemId = ?
            ORDER BY id
        `).all(Number(id)).map(item => ({
            ...item,
            data: new Date(item.data)
        }));

        return ordem;
    }

    registrarHistorico(ordemId, descricao, status) {
        db.prepare(`
            INSERT INTO historico_os (ordemId, data, descricao, status)
            VALUES (?, ?, ?, ?)
        `).run(
            Number(ordemId),
            new Date().toISOString(),
            descricao,
            status
        );
    }

    criarOrdem(dados) {
        const cliente = this.usuarios.buscarCliente(dados.clienteId);
        const tecnico = this.usuarios.buscarTecnico(dados.tecnicoId);
        const equipamento = this.equipamentos.buscarEquipamento(
            dados.equipamentoId
        );

        if (!cliente) throw new Error("Cliente não encontrado.");
        if (!tecnico) throw new Error("Técnico não encontrado.");
        if (!equipamento) throw new Error("Equipamento não encontrado.");

        if (equipamento.clienteId !== cliente.id) {
            throw new Error(
                "O equipamento não pertence ao cliente selecionado."
            );
        }

        const descricao = dados.descricao?.trim();
        const defeitoRelatado =
            dados.defeitoRelatado?.trim() || descricao;

        if (!descricao) {
            throw new Error("Informe a descrição da ordem.");
        }

        const resultado = db.prepare(`
            INSERT INTO ordens_servico
            (
                clienteId,
                tecnicoId,
                equipamentoId,
                descricao,
                defeitoRelatado,
                prioridade,
                valor,
                status,
                diagnostico,
                solucaoAplicada,
                dataCriacao
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, 'ABERTA', '', '', ?)
        `).run(
            cliente.id,
            tecnico.id,
            equipamento.id,
            descricao,
            defeitoRelatado,
            dados.prioridade || "NORMAL",
            Number(dados.valor || 0),
            new Date().toISOString()
        );

        const id = Number(resultado.lastInsertRowid);

        this.registrarHistorico(
            id,
            "Ordem de serviço criada.",
            "ABERTA"
        );

        return this.montarOrdem(id);
    }

    listarOrdens() {
        const ordens = db.prepare(`
            SELECT id FROM ordens_servico ORDER BY id DESC
        `).all();

        return ordens.map(item => this.montarOrdem(item.id));
    }

    buscarOrdem(id) {
        return this.montarOrdem(id);
    }

    editarOrdem(id, dados) {
        const ordem = this.buscarOrdem(id);

        if (!ordem) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        const cliente = this.usuarios.buscarCliente(dados.clienteId);
        const tecnico = this.usuarios.buscarTecnico(dados.tecnicoId);
        const equipamento = this.equipamentos.buscarEquipamento(
            dados.equipamentoId
        );

        if (!cliente || !tecnico || !equipamento) {
            throw new Error(
                "Cliente, técnico ou equipamento não encontrado."
            );
        }

        if (equipamento.clienteId !== cliente.id) {
            throw new Error(
                "O equipamento não pertence ao cliente selecionado."
            );
        }

        const descricao = dados.descricao?.trim();
        const defeitoRelatado =
            dados.defeitoRelatado?.trim() || descricao;

        if (!descricao) {
            throw new Error("Informe a descrição da ordem.");
        }

        db.prepare(`
            UPDATE ordens_servico
            SET
                clienteId = ?,
                tecnicoId = ?,
                equipamentoId = ?,
                descricao = ?,
                defeitoRelatado = ?,
                prioridade = ?,
                valor = ?
            WHERE id = ?
        `).run(
            cliente.id,
            tecnico.id,
            equipamento.id,
            descricao,
            defeitoRelatado,
            dados.prioridade || ordem.prioridade,
            Number(dados.valor ?? ordem.valor),
            Number(id)
        );

        this.registrarHistorico(
            id,
            "Ordem de serviço editada.",
            ordem.status
        );

        return this.buscarOrdem(id);
    }

    atualizarStatus(id, novoStatus) {
        const ordem = this.buscarOrdem(id);

        if (!ordem) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        const permitidos = [
            "ABERTA",
            "EM ANDAMENTO",
            "CONCLUÍDA"
        ];

        if (!permitidos.includes(novoStatus)) {
            throw new Error("Status inválido.");
        }

        db.prepare(`
            UPDATE ordens_servico
            SET status = ?
            WHERE id = ?
        `).run(novoStatus, Number(id));

        this.registrarHistorico(
            id,
            `Status alterado para ${novoStatus}.`,
            novoStatus
        );

        return this.buscarOrdem(id);
    }

    atualizarDiagnostico(id, diagnostico) {
        const ordem = this.buscarOrdem(id);

        if (!ordem) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        db.prepare(`
            UPDATE ordens_servico
            SET diagnostico = ?
            WHERE id = ?
        `).run(diagnostico, Number(id));

        this.registrarHistorico(
            id,
            "Diagnóstico atualizado.",
            ordem.status
        );

        return this.buscarOrdem(id);
    }

    atualizarSolucao(id, solucao) {
        const ordem = this.buscarOrdem(id);

        if (!ordem) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        db.prepare(`
            UPDATE ordens_servico
            SET solucaoAplicada = ?
            WHERE id = ?
        `).run(solucao, Number(id));

        this.registrarHistorico(
            id,
            "Solução aplicada atualizada.",
            ordem.status
        );

        return this.buscarOrdem(id);
    }

    excluirOrdem(id) {
        const ordem = this.buscarOrdem(id);

        if (!ordem) {
            throw new Error("Ordem de serviço não encontrada.");
        }

        db.prepare(`
            DELETE FROM ordens_servico
            WHERE id = ?
        `).run(Number(id));

        return true;
    }
}
