
import express from "express";
import osRoutes from "./routes/osRoutes.js";

const app = express();

const PORT = 3000;

// Permite receber dados em JSON
app.use(express.json());

// Rota principal da API
app.get("/", (req, res) => {
    res.status(200).json({
        sucesso: true,
        mensagem: "API TechOS funcionando!"
    });
});

// Rotas de ordens de serviço
app.use("/api/os", osRoutes);

// Inicialização do servidor
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("       API TECHOS");
    console.log("--------------------------------");
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Ordens: http://localhost:${PORT}/api/os`);
});
