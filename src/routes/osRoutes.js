
import express from "express";
import OrdemServicoController from "../controllers/OrdemServicoController.js";

const router = express.Router();
const controller = new OrdemServicoController();

// LISTAR ORDENS
router.get("/", (req, res) => {
    try {
        res.json({
            sucesso: true,
            dados: controller.listarOrdens(),
            mensagem: "Ordens listadas com sucesso."
        });
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// BUSCAR ORDEM POR ID
router.get("/:id", (req, res) => {
    try {
        const ordem = controller.buscarOrdem(req.params.id);

        if (!ordem) {
            return res.status(404).json({
                sucesso: false,
                mensagem: "Ordem não encontrada."
            });
        }

        res.json({
            sucesso: true,
            dados: ordem
        });
    } catch (erro) {
        res.status(500).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// CADASTRAR ORDEM
router.post("/", (req, res) => {
    try {
        const ordem = controller.criarOrdem(req.body);

        res.status(201).json({
            sucesso: true,
            dados: ordem,
            mensagem: "Ordem cadastrada com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// EDITAR ORDEM OU ATUALIZAR STATUS
router.put("/:id", (req, res) => {
    try {
        let ordem;

        if (req.body.status) {
            ordem = controller.atualizarStatus(
                req.params.id,
                req.body.status
            );
        } else {
            ordem = controller.editarOrdem(
                req.params.id,
                req.body
            );
        }

        res.json({
            sucesso: true,
            dados: ordem,
            mensagem: "Ordem atualizada com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// ATUALIZAR DIAGNÓSTICO
router.patch("/:id/diagnostico", (req, res) => {
    try {
        const ordem = controller.atualizarDiagnostico(
            req.params.id,
            req.body.diagnostico
        );

        res.json({
            sucesso: true,
            dados: ordem,
            mensagem: "Diagnóstico atualizado com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// ATUALIZAR SOLUÇÃO
router.patch("/:id/solucao", (req, res) => {
    try {
        const ordem = controller.atualizarSolucao(
            req.params.id,
            req.body.solucao
        );

        res.json({
            sucesso: true,
            dados: ordem,
            mensagem: "Solução atualizada com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

// EXCLUIR ORDEM
router.delete("/:id", (req, res) => {
    try {
        controller.excluirOrdem(req.params.id);

        res.json({
            sucesso: true,
            mensagem: "Ordem excluída com sucesso."
        });
    } catch (erro) {
        res.status(400).json({
            sucesso: false,
            mensagem: erro.message
        });
    }
});

export default router;
