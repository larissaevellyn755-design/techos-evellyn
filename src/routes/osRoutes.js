
import express from "express";
import OrdemServicoController from "../controllers/OrdemServicoController.js";

const router = express.Router();
const controller = new OrdemServicoController();

// GET - Listar todas as ordens
router.get("/", (req, res) => {
    try {
        const ordens = controller.listarOrdens();

        return res.status(200).json({
            sucesso: true,
            dados: ordens,
            mensagem: "Ordens listadas com sucesso."
        });
    } catch (erro) {
        return res.status(500).json({
            sucesso: false,
            dados: null,
            mensagem: erro.message
        });
    }
});

// POST - Cadastrar uma nova ordem
router.post("/", (req, res) => {
    try {
        const { cliente, tecnico, descricao } = req.body;

        if (!cliente || !tecnico || !descricao) {
            return res.status(400).json({
                sucesso: false,
                dados: null,
                mensagem: "Informe cliente, técnico e descrição."
            });
        }

        const novaOrdem = controller.criarOrdem({
            cliente: {
                id: Date.now(),
                ...cliente
            },
            tecnico: {
                id: Date.now() + 1,
                ...tecnico
            },
            descricao
        });

        return res.status(201).json({
            sucesso: true,
            dados: novaOrdem,
            mensagem: "Ordem cadastrada com sucesso."
        });
    } catch (erro) {
        return res.status(400).json({
            sucesso: false,
            dados: null,
            mensagem: erro.message
        });
    }
});

// PUT - Editar uma ordem
router.put("/:id", (req, res) => {
    try {
        const { cliente, tecnico, descricao } = req.body;

        const ordemAtualizada = controller.editarOrdem(
            req.params.id,
            { cliente, tecnico, descricao }
        );

        return res.status(200).json({
            sucesso: true,
            dados: ordemAtualizada,
            mensagem: "Ordem atualizada com sucesso."
        });
    } catch (erro) {
        return res.status(400).json({
            sucesso: false,
            dados: null,
            mensagem: erro.message
        });
    }
});

// DELETE - Excluir uma ordem
router.delete("/:id", (req, res) => {
    try {
        controller.excluirOrdem(req.params.id);

        return res.status(200).json({
            sucesso: true,
            dados: null,
            mensagem: "Ordem excluída com sucesso."
        });
    } catch (erro) {
        return res.status(404).json({
            sucesso: false,
            dados: null,
            mensagem: erro.message
        });
    }
});

export default router;
