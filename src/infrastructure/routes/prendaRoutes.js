import { Router } from "express";

export default function prendaRoutes(controller) {
  const router = Router();
  router.post  ("/prendas",      (req, res) => controller.create(req, res));
  router.get   ("/prendas",      (req, res) => controller.getAll(req, res));
  router.get   ("/prendas/:id",  (req, res) => controller.getById(req, res));
  router.delete("/prendas/:id",  (req, res) => controller.delete(req, res));
  return router;
}
