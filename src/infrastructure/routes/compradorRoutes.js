import { Router } from "express";

export default function compradorRoutes(controller) {
  const router = Router();
  router.post  ("/compradores",      (req, res) => controller.create(req, res));
  router.get   ("/compradores",      (req, res) => controller.getAll(req, res));
  router.get   ("/compradores/:id",  (req, res) => controller.getById(req, res));
  router.delete("/compradores/:id",  (req, res) => controller.delete(req, res));
  return router;
}
