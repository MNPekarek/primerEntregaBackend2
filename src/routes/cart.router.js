import express from "express";
import passport from "passport";
import { carritoService } from "../services/CarritoService.js";
import { validarRol } from "../middleware/rol.middleware.js";

const router = express.Router();

// POST - Crear carrito
router.post("/", async (req, res) => {
  try {
    const cart = await carritoService.crearCarrito();
    res.status(201).json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Obtener carrito
router.get("/:cid", async (req, res) => {
  try {
    const cart = await carritoService.obtenerCarritoPorId(req.params.cid);
    if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    res.status(200).json({ status: "success", payload: cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Agregar producto 
router.post(
  "/:cid/product/:pid",
  passport.authenticate("current", { session: false }),
  validarRol(["user"]),
  async (req, res) => {
    try {
      const updated = await carritoService.agregarProductoAlCarrito(
        req.params.cid,
        req.params.pid,
        req.body.quantity
      );
      if (!updated) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

      res.status(201).json({ status: "success", payload: updated });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

// DELETE - Eliminar producto
router.delete("/:cid/product/:pid", async (req, res) => {
  try {
    const updated = await carritoService.eliminarProductoDelCarrito(req.params.cid, req.params.pid);
    if (!updated) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    res.status(200).json({ status: "success", message: "Producto eliminado", payload: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE - Eliminar carrito
router.delete("/:cid", async (req, res) => {
  try {
    const deleted = await carritoService.eliminarCarrito(req.params.cid);
    if (!deleted) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

    res.status(200).json({ status: "success", payload: deleted });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;