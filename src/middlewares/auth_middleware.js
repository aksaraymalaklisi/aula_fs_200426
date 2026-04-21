// auth_middleware.js
import jsonwebtoken from "jsonwebtoken";

// Middleware de autenticação
export const authenticate = (req, res, next) => {
    const authHeader = req.headers('authorization');

    //Verificar se o header existe
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({message: "Token não foi encontrado."})
    }

    // Extrair o token
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jsonwebtoken.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({message: "Token expirado."});
        }
        res.status(403).json({message: "Token inválido."});
    }
};

// Middleware de autorização
export const authorize = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({
            message: "Acesso negado: permissão insuficiente."
        });
    }
};

export default auth_middleware;