import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import usuariosRouter from "./routes/usuariosRoutes.js";
import { logRequests } from "./middlewares/logRequests.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(logRequests);

app.use("/", usuariosRouter);


app.use((err, req, res, next) => {
  console.error("Error no controlado:", err);
  res.status(500).json({
    ok: false,
    message: "Error interno del servidor",
  });
});


app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
