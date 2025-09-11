import express from "express";
import passport from "passport";
import { productoService } from "../services/ProductoService.js";
import { validarRol } from "../middleware/rol.middleware.js";

const router = express.Router();

// GET - Listar productos
router.get("/", async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;
    const data = await productoService.listarProductos({ limit, page });
    const products = data.docs;
    delete data.docs;

    res.status(200).json({ status: "success", payload: products, ...data });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// GET - Por ID
router.get("/:pid", async (req, res) => {
  try {
    const product = await productoService.obtenerProductoPorId(req.params.pid);
    res.status(200).json({ status: "success", payload: product });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// GET - Por categoría
router.get("/category/:category", async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;
    const data = await productoService.listarPorCategoria(req.params.category, { limit, page });
    const products = data.docs;
    delete data.docs;

    res.status(200).json({ status: "success", payload: products, ...data });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// POST - Crear producto 
router.post(
  "/",
  passport.authenticate("current", { session: false }),
  validarRol(["admin"]),
  async (req, res) => {
    try {
      const product = await productoService.crearProducto(req.body);
      res.status(201).json({ status: "success", payload: product });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }
);

// PUT - Actualizar producto 
router.put(
  "/:pid",
  passport.authenticate("current", { session: false }),
  validarRol(["admin"]),
  async (req, res) => {
    try {
      const updated = await productoService.actualizarProducto(req.params.pid, req.body);
      res.status(200).json({ status: "success", payload: updated });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }
);

// DELETE - Eliminar producto 
router.delete(
  "/:pid",
  passport.authenticate("current", { session: false }),
  validarRol(["admin"]),
  async (req, res) => {
    try {
      const deleted = await productoService.eliminarProducto(req.params.pid);
      res.status(200).json({ status: "success", payload: deleted });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }
);

export default router;
