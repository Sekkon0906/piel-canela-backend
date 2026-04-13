export default class CompradorController {
  constructor({ createComprador, getAllCompradores, getCompradorById, deleteComprador }) {
    this.createComprador   = createComprador;
    this.getAllCompradores  = getAllCompradores;
    this.getCompradorById  = getCompradorById;
    this.deleteComprador   = deleteComprador;
  }

  async create(req, res) {
    try   { res.status(201).json(await this.createComprador.execute(req.body)); }
    catch (err) { res.status(400).json({ error: err.message }); }
  }
  async getAll(req, res) {
    try   { res.status(200).json(await this.getAllCompradores.execute()); }
    catch (err) { res.status(500).json({ error: err.message }); }
  }
  async getById(req, res) {
    try   { res.status(200).json(await this.getCompradorById.execute(req.params.id)); }
    catch (err) { res.status(404).json({ error: err.message }); }
  }
  async delete(req, res) {
    try   { await this.deleteComprador.execute(req.params.id); res.status(204).send(); }
    catch (err) { res.status(404).json({ error: err.message }); }
  }
}
