export default class PrendaController {
  constructor({ createPrenda, getAllPrendas, getPrendaById, deletePrenda }) {
    this.createPrenda  = createPrenda;
    this.getAllPrendas  = getAllPrendas;
    this.getPrendaById = getPrendaById;
    this.deletePrenda  = deletePrenda;
  }

  async create(req, res) {
    try   { res.status(201).json(await this.createPrenda.execute(req.body)); }
    catch (err) { res.status(400).json({ error: err.message }); }
  }
  async getAll(req, res) {
    try   { res.status(200).json(await this.getAllPrendas.execute()); }
    catch (err) { res.status(500).json({ error: err.message }); }
  }
  async getById(req, res) {
    try   { res.status(200).json(await this.getPrendaById.execute(req.params.id)); }
    catch (err) { res.status(404).json({ error: err.message }); }
  }
  async delete(req, res) {
    try   { await this.deletePrenda.execute(req.params.id); res.status(204).send(); }
    catch (err) { res.status(404).json({ error: err.message }); }
  }
}
