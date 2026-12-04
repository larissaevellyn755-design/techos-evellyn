
import express from "express";
import UsuarioController from "../controllers/UsuarioController.js";

const router = express.Router();
const controller = new UsuarioController();

// CLIENTES
router.get("/clientes", (req, res) => {
    try {
        res.json({
            sucesso: true,
            dados: controller.listarClientes(),
            mensagem: "Clientes listados com sucesso."
        });
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

router.post("/clientes", (req, res) => {
    try {
        const cliente = controller.cadastrarCliente(req.body);

        res.status(201).json({
            sucesso: true,
            dados: cliente.exibirDados(),
            mensagem: "Cliente cadastrado com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

router.put("/clientes/:id", (req, res) => {
    try {
        const cliente = controller.atualizarCliente(
            req.params.id,
            req.body
        );

        res.json({
            sucesso: true,
            dados: cliente.exibirDados(),
            mensagem: "Cliente atualizado com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// TÉCNICOS
router.get("/tecnicos", (req, res) => {
    try {
        res.json({
            sucesso: true,
            dados: controller.listarTecnicos(),
            mensagem: "Técnicos listados com sucesso."
        });
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

router.post("/tecnicos", (req, res) => {
    try {
        const tecnico = controller.cadastrarTecnico(req.body);

        res.status(201).json({
            sucesso: true,
            dados: tecnico.exibirDados(),
            mensagem: "Técnico cadastrado com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

router.put("/tecnicos/:id", (req, res) => {
    try {
        const tecnico = controller.atualizarTecnico(
            req.params.id,
            req.body
        );

        res.json({
            sucesso: true,
            dados: tecnico.exibirDados(),
            mensagem: "Técnico atualizado com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

export default router;
