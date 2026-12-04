
import express from "express";
import cors from "cors";

import osRoutes from "./routes/osRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import equipamentoRoutes from "./routes/equipamentoRoutes.js";

const app = express();
const PORT = 3000;

app.use(cors({
    origin: "http://127.0.0.1:5500",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        sucesso: true,
        mensagem: "API TechOS funcionando!"
    });
});

app.use("/api/os", osRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/equipamentos", equipamentoRoutes);

app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("          API TECHOS");
    console.log("--------------------------------");
    console.log(`Servidor: http://localhost:${PORT}`);
    console.log(`Ordens: http://localhost:${PORT}/api/os`);
    console.log(`Usuários: http://localhost:${PORT}/api/usuarios`);
    console.log(`Equipamentos: http://localhost:${PORT}/api/equipamentos`);
    console.log("CORS configurado para o Live Server.");
});
