import { PrendaRepository } from "../../domain/repositories/PrendaRepository.js";
import PrendaModel      from "../database/models/PrendaModel.js";

export default class MongoPrendaRepository extends PrendaRepository {
  async save(prenda) {
    await PrendaModel.findOneAndUpdate({ id: prenda.id }, prenda, { upsert: true, new: true });
    return prenda;
  }
  async findAll()    { return await PrendaModel.find().lean(); }
  async findById(id) { return await PrendaModel.findOne({ id }).lean() ?? null; }
  async delete(id) {
    const result = await PrendaModel.findOneAndDelete({ id });
    if (!result) throw new Error(`Prenda con id "${id}" no encontrada`);
  }
}
