import CompradorRepository from "../../domain/repositories/CompradorRepository.js";
import CompradorModel      from "../database/models/CompradorModel.js";

export default class MongoCompradorRepository extends CompradorRepository {
  async save(comprador) {
    await CompradorModel.findOneAndUpdate({ id: comprador.id }, comprador, { upsert: true, new: true });
    return comprador;
  }
  async findAll()    { return await CompradorModel.find().lean(); }
  async findById(id) { return await CompradorModel.findOne({ id }).lean() ?? null; }
  async delete(id) {
    const result = await CompradorModel.findOneAndDelete({ id });
    if (!result) throw new Error(`Comprador con id "${id}" no encontrado`);
  }
}
