
import express from "express";
import EquipamentoController from "../controllers/EquipamentoController.js";

const router = express.Router();
const controller = new EquipamentoController();

// LISTAR TODOS OS EQUIPAMENTOS
router.get("/", (req, res) => {
    try {
        const equipamentos = controller.listarEquipamentos();

        res.status(200).json({
            sucesso: true,
            dados: equipamentos,
            mensagem: "Equipamentos listados com sucesso."
        });
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// LISTAR EQUIPAMENTOS DE UM CLIENTE
router.get("/cliente/:clienteId", (req, res) => {
    try {
        const equipamentos = controller.listarPorCliente(
            req.params.clienteId
        );

        res.status(200).json({
            sucesso: true,
            dados: equipamentos,
            mensagem: "Equipamentos do cliente listados com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// BUSCAR EQUIPAMENTO POR ID
router.get("/:id", (req, res) => {
    try {
        const equipamento = controller.buscarEquipamento(req.params.id);

        if (!equipamento) {
            return res.status(404).json({
                sucesso: false,
                mensagem: "Equipamento não encontrado."
            });
        }

        res.status(200).json({
            sucesso: true,
            dados: equipamento
        });
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// CADASTRAR EQUIPAMENTO
router.post("/", (req, res) => {
    try {
        const equipamento = controller.cadastrarEquipamento(req.body);

        res.status(201).json({
            sucesso: true,
            dados: equipamento,
            mensagem: "Equipamento cadastrado com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// EXCLUIR EQUIPAMENTO
router.delete("/:id", (req, res) => {
    try {
        controller.excluirEquipamento(req.params.id);

        res.status(200).json({
            sucesso: true,
            mensagem: "Equipamento excluído com sucesso."
        });
    } catch (erro) {
        res.status(404).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

export default router;
