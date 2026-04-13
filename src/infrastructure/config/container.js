// ── Prendas ──────────────────────────────────────────────────────────────────
import MongoPrendaRepository from "../repositories/MongoPrendaRepository.js";
import CreatePrenda          from "../../application/usecases/CreatePrenda.js";
import GetAllPrendas         from "../../application/usecases/GetAllPrendas.js";
import GetPrendaById         from "../../application/usecases/GetPrendaById.js";
import DeletePrenda          from "../../application/usecases/DeletePrenda.js";
import PrendaController      from "../controllers/PrendaController.js";

// ── Compradores ───────────────────────────────────────────────────────────────
import MongoCompradorRepository from "../repositories/MongoCompradorRepository.js";
import CreateComprador          from "../../application/usecases/CreateComprador.js";
import GetAllCompradores        from "../../application/usecases/GetAllCompradores.js";
import GetCompradorById         from "../../application/usecases/GetCompradorById.js";
import DeleteComprador          from "../../application/usecases/DeleteComprador.js";
import CompradorController      from "../controllers/CompradorController.js";

// 1. Repositorios
const prendaRepository    = new MongoPrendaRepository();
const compradorRepository = new MongoCompradorRepository();

// 2. Use cases — Prendas
const createPrenda  = new CreatePrenda(prendaRepository);
const getAllPrendas  = new GetAllPrendas(prendaRepository);
const getPrendaById = new GetPrendaById(prendaRepository);
const deletePrenda  = new DeletePrenda(prendaRepository);

// 2. Use cases — Compradores
const createComprador  = new CreateComprador(compradorRepository);
const getAllCompradores = new GetAllCompradores(compradorRepository);
const getCompradorById = new GetCompradorById(compradorRepository);
const deleteComprador  = new DeleteComprador(compradorRepository);

// 3. Controllers
export const prendaController = new PrendaController({
  createPrenda, getAllPrendas, getPrendaById, deletePrenda,
});

export const compradorController = new CompradorController({
  createComprador, getAllCompradores, getCompradorById, deleteComprador,
});
