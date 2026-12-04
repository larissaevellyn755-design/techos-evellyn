
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const pastaDados = resolve(__dirname, "../../data");
mkdirSync(pastaDados, { recursive: true });

const caminhoBanco = resolve(pastaDados, "techos.db");

const db = new DatabaseSync(caminhoBanco);

db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
    CREATE TABLE IF NOT EXISTS clientes (
        id INTEGER PRIMARY KEY,
        nome TEXT NOT NULL,
        email TEXT NOT NULL,
        telefone TEXT NOT NULL,
        cpfCnpj TEXT NOT NULL,
        endereco TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS tecnicos (
        id INTEGER PRIMARY KEY,
        nome TEXT NOT NULL,
        email TEXT NOT NULL,
        especialidade TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS equipamentos (
        id INTEGER PRIMARY KEY,
        clienteId INTEGER NOT NULL,
        tipo TEXT NOT NULL,
        marca TEXT NOT NULL,
        modelo TEXT NOT NULL,
        numeroSerie TEXT NOT NULL UNIQUE,
        dataCadastro TEXT,
        FOREIGN KEY (clienteId) REFERENCES clientes(id)
    );

    CREATE TABLE IF NOT EXISTS ordens_servico (
        id INTEGER PRIMARY KEY,
        clienteId INTEGER NOT NULL,
        tecnicoId INTEGER NOT NULL,
        equipamentoId INTEGER NOT NULL,
        descricao TEXT NOT NULL,
        defeitoRelatado TEXT,
        prioridade TEXT NOT NULL DEFAULT 'NORMAL',
        valor REAL NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'ABERTA',
        diagnostico TEXT DEFAULT '',
        solucaoAplicada TEXT DEFAULT '',
        dataCriacao TEXT,
        FOREIGN KEY (clienteId) REFERENCES clientes(id),
        FOREIGN KEY (tecnicoId) REFERENCES tecnicos(id),
        FOREIGN KEY (equipamentoId) REFERENCES equipamentos(id)
    );

    CREATE TABLE IF NOT EXISTS historico_os (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ordemId INTEGER NOT NULL,
        data TEXT NOT NULL,
        descricao TEXT NOT NULL,
        status TEXT,
        FOREIGN KEY (ordemId) REFERENCES ordens_servico(id)
            ON DELETE CASCADE
    );
`);

export default db;
