import { Router } from "express";
import {
  registrarUsuario,
  loginUsuario,
  obtenerUsuario,
} from "../controllers/usuariosController.js";
import { checkCredentials } from "../middlewares/checkCredentials.js";
import { requireToken } from "../middlewares/requireToken.js";

const router = Router();


router.post("/usuarios", checkCredentials, registrarUsuario);


router.post("/login", checkCredentials, loginUsuario);

router.get("/usuarios", requireToken, obtenerUsuario);

export default router;
