import User from "../models/User.js";
import jwt from "jsonwebtoken";

const authenticate = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization) {
            return res.status(401).json({ message: "The token is required." });
        }

        const parts = authorization.split(" ");
        if (parts.length !== 2) {
            return res.status(401).json({ message: "The token is incorrect." });
        }

        const [scheme, token] = parts;
        if (scheme !== "Bearer") {
            return res.status(401).json({ message: "The token is not correct." });
        }

        // Dica: caso queira ver no terminal exatamente o que está chegando:
        // console.log("Token recebido:", token);

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Suporta tanto decoded._id quanto decoded.id
        const userId = decoded._id || decoded.id;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        if (!user.status) {
            return res.status(401).json({
                message: "The user is not active. Please contact the school administration."
            });
        }

        req.user = user;
        next();
    } catch (error) {
        // Se o token for malformado, inválido ou expirado, responde com 401 amigável
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token invalid or expired." });
        }
        next(error);
    }
};

export default authenticate;
