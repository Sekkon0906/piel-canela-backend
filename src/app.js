import express            from "express";
import cors               from "cors";
import prendaRoutes       from "./infrastructure/routes/prendaRoutes.js";
import compradorRoutes    from "./infrastructure/routes/compradorRoutes.js";
import { prendaController, compradorController } from "./infrastructure/config/container.js";

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api", prendaRoutes(prendaController));
app.use("/api", compradorRoutes(compradorController));

export default app;
