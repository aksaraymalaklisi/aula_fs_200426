// user_route.js
import { Router as router } from "express";
import { authenticate, authorize } from "../middlewares/auth_middleware";

// Rota pública - qualquer um pode acessar
router.get("/public", (req, res) => {
    res.json({message: "Conteúdo público"});
});

// Rota protegida - precisa estar logado
router.get("/profile", authenticate, (req, res) => {
    res.json({ user: req.user});
});

// Rota admin - apenas role admin
router.delete("/user/:id", authenticate, authorize('admin'), (req, res) => {
    res.json({message: "Usuário apagado."})
});