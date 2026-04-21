// auth_controller.js
import jsonwebtoken from "jsonwebtoken";
import bcrypt from 'bcrypt';

const users = [
    {
        id: "user_1",
        email: "joao@gmail.com",
        // Hash de: senhaforte123
        password: "$2a$12$OAWy253oRwMa5I/mMlAqzeuO5NlY2duAs5PIhlBkRVD61h8DnbGLK",
        role: "admin"
    }
]

export const login = async(req, res) => {
    try {
        const {email, password} = req.body;

        // 1. Encontrar o usuário
        const user = users.find((u) => u.email === email);
        if (!user) {
            return res.status(401).json({message: "Credenciais inválidas."});
        }

        // 2. Verificar a senha com bcrypt
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return res.status(401).json({message: "Credenciais inválidas"});
        }

        // 3. Gerar o JWT
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };

        const token = jsonwebtoken.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN,
        });

        // 4. Retornar o token JWT
        res.status(200).json({
            message: "Login realizado com sucesso.",
            token,
            user: {id: user.id, email: user.email, role: user.role},
        });
    } catch (error) {
        res.status(500).json({message: "Erro interno."})
    }
};

export default auth_controller;