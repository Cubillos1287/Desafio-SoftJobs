import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { pool } from "../db.js";

dotenv.config();


export const registrarUsuario = async (req, res) => {
  try {
    const { email, password, rol, lenguage } = req.body;


    const { rows: existentes } = await pool.query(
      "SELECT id FROM usuarios WHERE email = $1",
      [email]
    );

    if (existentes.length > 0) {
      return res.status(400).json({
        ok: false,
        message: "El email ya está registrado",
      });
    }


    const passwordHash = await bcrypt.hash(password, 10);

    const { rows } = await pool.query(
      `INSERT INTO usuarios (email, password, rol, lenguage)
       VALUES ($1, $2, $3, $4)
       RETURNING id, email, rol, lenguage`,
      [email, passwordHash, rol || "user", lenguage || "es"]
    );

    const nuevoUsuario = rows[0];

    res.status(201).json({
      ok: true,
      message: "Usuario registrado",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    console.error("Error en registrarUsuario:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno al registrar usuario",
    });
  }
};


export const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    const { rows } = await pool.query(
      "SELECT * FROM usuarios WHERE email = $1",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        ok: false,
        message: "Email o contraseña incorrectos",
      });
    }

    const usuario = rows[0];

    const passwordValida = await bcrypt.compare(password, usuario.password);

    if (!passwordValida) {
      return res.status(401).json({
        ok: false,
        message: "Email o contraseña incorrectos",
      });
    }


    const token = jwt.sign(
      { email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    res.json({
      ok: true,
      message: "Login exitoso",
      token,
    });
  } catch (error) {
    console.error("Error en loginUsuario:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno al hacer login",
    });
  }
};


export const obtenerUsuario = async (req, res) => {
  try {
    const email = req.email; 
    console.log ("Email obtenido del token:", email);

    const { rows } = await pool.query(
      "SELECT id, email, rol, lenguage FROM usuarios WHERE email = $1",
      [email]
    );
    console.log("Resultado de la consulta:", rows);

    if (rows.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "Usuario no encontrado",
      });
    }

    res.json({
      ok: true,
      usuario: rows[0],
    });
  } catch (error) {
    console.error("Error en obtenerUsuario:", error);
    res.status(500).json({
      ok: false,
      message: "Error interno al obtener usuario",
    });
  }
};
