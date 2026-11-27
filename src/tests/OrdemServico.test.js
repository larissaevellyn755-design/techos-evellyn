
import { describe, it } from "node:test";
import assert from "node:assert/strict";

import OrdemServico from "../models/OrdemServico.js";
import Cliente from "../models/Cliente.js";
import Tecnico from "../models/Tecnico.js";
import GerenciadorOS from "../models/GerenciadorOS.js";

describe("Testes do TechOS", () => {

    it("Deve criar uma ordem de serviço corretamente", () => {
        const cliente = new Cliente(
            101,
            "Ana Oliveira",
            "ana@email.com",
            "81999999999"
        );

        const tecnico = new Tecnico(
            202,
            "Carlos Santos",
            "carlos@email.com",
            "Informática"
        );

        const ordem = new OrdemServico(
            1,
            cliente,
            tecnico,
            "Manutenção de computador"
        );

        assert.equal(ordem.id, 1);
        assert.equal(ordem.status, "ABERTA");
        assert.equal(ordem.cliente.nome, "Ana Oliveira");
    });

    it("Não deve criar uma ordem sem cliente ou técnico", () => {
        assert.throws(() => {
            new OrdemServico(2, null, null, "Manutenção");
        });
    });

    it("Deve atualizar o status da ordem", () => {
        const cliente = new Cliente(
            103,
            "Maria Souza",
            "maria@email.com",
            "81988888888"
        );

        const tecnico = new Tecnico(
            204,
            "Pedro Lima",
            "pedro@email.com",
            "Redes"
        );

        const ordem = new OrdemServico(
            3,
            cliente,
            tecnico,
            "Configuração de rede"
        );

        ordem.atualizarStatus("EM ANDAMENTO");

        assert.equal(ordem.status, "EM ANDAMENTO");
    });

    it("Não deve aceitar um status inválido", () => {
        const cliente = new Cliente(
            105,
            "João Silva",
            "joao@email.com",
            "81977777777"
        );

        const tecnico = new Tecnico(
            206,
            "Lucas Alves",
            "lucas@email.com",
            "Hardware"
        );

        const ordem = new OrdemServico(
            4,
            cliente,
            tecnico,
            "Troca de peças"
        );

        assert.throws(() => {
            ordem.atualizarStatus("CANCELADA");
        });
    });

    it("Deve manter uma única instância do GerenciadorOS", () => {
        const primeiro = new GerenciadorOS();
        const segundo = new GerenciadorOS();

        assert.equal(primeiro, segundo);
    });

});
