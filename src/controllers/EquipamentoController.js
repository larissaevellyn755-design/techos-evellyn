
import db from "../database/database.js";
import Equipamento from "../models/Equipamento.js";
import UsuarioController from "./UsuarioController.js";

export default class EquipamentoController {
    constructor() {
        this.usuarioController = new UsuarioController();
    }

    cadastrarEquipamento(dados) {
        const { clienteId, tipo, marca, modelo, numeroSerie } = dados;

        if (!clienteId || !tipo || !marca || !modelo || !numeroSerie) {
            throw new Error("Preencha todos os dados do equipamento.");
        }

        const cliente = this.usuarioController.buscarCliente(clienteId);

        if (!cliente) {
            throw new Error("Cliente não encontrado. Cadastre primeiro.");
        }

        const existente = db.prepare(`
            SELECT id FROM equipamentos WHERE numeroSerie = ?
        `).get(numeroSerie.trim());

        if (existente) {
            throw new Error("Já existe um equipamento com esse número de série.");
        }

        const dataCadastro = new Date().toISOString();

        const resultado = db.prepare(`
            INSERT INTO equipamentos
            (clienteId, tipo, marca, modelo, numeroSerie, dataCadastro)
            VALUES (?, ?, ?, ?, ?, ?)
        `).run(
            Number(clienteId),
            tipo.trim(),
            marca.trim(),
            modelo.trim(),
            numeroSerie.trim(),
            dataCadastro
        );

        return this.buscarEquipamento(Number(resultado.lastInsertRowid));
    }

    listarEquipamentos() {
        return db.prepare(`
            SELECT * FROM equipamentos ORDER BY id
        `).all().map(dados => this.converterEquipamento(dados).exibirDados());
    }

    buscarEquipamento(id) {
        const dados = db.prepare(`
            SELECT * FROM equipamentos WHERE id = ?
        `).get(Number(id));

        if (!dados) return null;

        return this.converterEquipamento(dados);
    }

    converterEquipamento(dados) {
        const equipamento = new Equipamento(
            dados.id,
            dados.clienteId,
            dados.tipo,
            dados.marca,
            dados.modelo,
            dados.numeroSerie
        );

        equipamento.dataCadastro = dados.dataCadastro
            ? new Date(dados.dataCadastro)
            : null;

        return equipamento;
    }

    listarPorCliente(clienteId) {
        const cliente = this.usuarioController.buscarCliente(clienteId);

        if (!cliente) {
            throw new Error("Cliente não encontrado.");
        }

        return db.prepare(`
            SELECT * FROM equipamentos
            WHERE clienteId = ?
            ORDER BY id
        `).all(Number(clienteId))
            .map(dados => this.converterEquipamento(dados).exibirDados());
    }

    excluirEquipamento(id) {
        const equipamento = this.buscarEquipamento(id);

        if (!equipamento) {
            throw new Error("Equipamento não encontrado.");
        }

        const ordem = db.prepare(`
            SELECT id FROM ordens_servico WHERE equipamentoId = ?
        `).get(Number(id));

        if (ordem) {
            throw new Error(
                "Não é possível excluir: o equipamento está vinculado a uma ordem de serviço."
            );
        }

        db.prepare(`
            DELETE FROM equipamentos WHERE id = ?
        `).run(Number(id));

        return true;
    }
}
