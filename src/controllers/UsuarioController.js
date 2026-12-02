
import db from "../database/database.js";
import UsuarioFactory from "../models/UsuarioFactory.js";

export default class UsuarioController {

    // =====================================
    // CLIENTES
    // =====================================

    cadastrarCliente(dados) {
        const { nome, email, telefone, cpfCnpj, endereco } = dados;

        if (!nome || !email || !telefone || !cpfCnpj || !endereco) {
            throw new Error(
                "Preencha nome, CPF/CNPJ, e-mail, telefone e endereço."
            );
        }

        const resultado = db.prepare(`
            INSERT INTO clientes
            (nome, email, telefone, cpfCnpj, endereco)
            VALUES (?, ?, ?, ?, ?)
        `).run(
            nome.trim(),
            email.trim(),
            telefone.trim(),
            cpfCnpj.trim(),
            endereco.trim()
        );

        return this.buscarCliente(Number(resultado.lastInsertRowid));
    }

    listarClientes() {
        return db.prepare(`
            SELECT * FROM clientes ORDER BY id
        `).all().map(cliente =>
            UsuarioFactory.criarUsuario("cliente", cliente).exibirDados()
        );
    }

    buscarCliente(id) {
        const cliente = db.prepare(`
            SELECT * FROM clientes WHERE id = ?
        `).get(Number(id));

        if (!cliente) return null;

        return UsuarioFactory.criarUsuario("cliente", cliente);
    }

    atualizarCliente(id, dados) {
        const cliente = this.buscarCliente(id);

        if (!cliente) {
            throw new Error("Cliente não encontrado.");
        }

        const nome = dados.nome ?? cliente.nome;
        const email = dados.email ?? cliente.email;
        const telefone = dados.telefone ?? cliente.telefone;
        const cpfCnpj = dados.cpfCnpj ?? cliente.cpfCnpj;
        const endereco = dados.endereco ?? cliente.endereco;

        if (!nome.trim() || !email.trim() || !telefone.trim() ||
            !cpfCnpj.trim() || !endereco.trim()) {
            throw new Error("Preencha todos os dados do cliente.");
        }

        db.prepare(`
            UPDATE clientes
            SET nome = ?, email = ?, telefone = ?,
                cpfCnpj = ?, endereco = ?
            WHERE id = ?
        `).run(
            nome.trim(),
            email.trim(),
            telefone.trim(),
            cpfCnpj.trim(),
            endereco.trim(),
            Number(id)
        );

        return this.buscarCliente(id);
    }

    // =====================================
    // TÉCNICOS
    // =====================================

    cadastrarTecnico(dados) {
        const { nome, email, especialidade } = dados;

        if (!nome || !email || !especialidade) {
            throw new Error(
                "Preencha nome, e-mail e especialidade do técnico."
            );
        }

        const resultado = db.prepare(`
            INSERT INTO tecnicos (nome, email, especialidade)
            VALUES (?, ?, ?)
        `).run(
            nome.trim(),
            email.trim(),
            especialidade.trim()
        );

        return this.buscarTecnico(Number(resultado.lastInsertRowid));
    }

    listarTecnicos() {
        return db.prepare(`
            SELECT * FROM tecnicos ORDER BY id
        `).all().map(tecnico =>
            UsuarioFactory.criarUsuario("tecnico", tecnico).exibirDados()
        );
    }

    buscarTecnico(id) {
        const tecnico = db.prepare(`
            SELECT * FROM tecnicos WHERE id = ?
        `).get(Number(id));

        if (!tecnico) return null;

        return UsuarioFactory.criarUsuario("tecnico", tecnico);
    }

    atualizarTecnico(id, dados) {
        const tecnico = this.buscarTecnico(id);

        if (!tecnico) {
            throw new Error("Técnico não encontrado.");
        }

        const nome = dados.nome ?? tecnico.nome;
        const email = dados.email ?? tecnico.email;
        const especialidade = dados.especialidade ?? tecnico.especialidade;

        if (!nome.trim() || !email.trim() || !especialidade.trim()) {
            throw new Error("Preencha todos os dados do técnico.");
        }

        db.prepare(`
            UPDATE tecnicos
            SET nome = ?, email = ?, especialidade = ?
            WHERE id = ?
        `).run(
            nome.trim(),
            email.trim(),
            especialidade.trim(),
            Number(id)
        );

        return this.buscarTecnico(id);
    }
}
