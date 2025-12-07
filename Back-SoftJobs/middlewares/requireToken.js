import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const requireToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      ok: false,
      message: "Falta header Authorization",
    });
  }

  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      ok: false,
      message: "Formato de token inválido, usa: Bearer <token>",
    });
  }

  try {
   
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log ("Token decofificado:", decoded);
    req.email = decoded.email;
   
    next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      message: "Token inválido o expirado",
    });
  }
};
