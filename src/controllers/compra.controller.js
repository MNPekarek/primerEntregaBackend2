import { carritoService } from "../services/CarritoService.js";
import { productoService } from "../services/ProductoService.js";
import { TicketModel } from "../DAO/models/ticket.model.js";
import { generarCodigoUnico } from "../utils/codeGenerator.js";

export const procesarCompra = async (req, res) => {
  const carritoId = req.params.cid;
  const usuario = req.user;

  if (!carritoId || carritoId === "null") {
    return res.status(400).json({ error: "ID de carrito inválido" });
  }

  const carrito = await carritoService.obtenerPorId(carritoId);
  if (!carrito) return res.status(404).json({ error: "Carrito no encontrado" });

  let total = 0;
  const productosNoProcesados = [];
  const productosProcesados = [];

  for (const item of carrito.products) {
    const producto = await productoService.obtenerPorId(item.product._id);

    if (producto.stock >= item.quantity) {
      producto.stock -= item.quantity;
      await producto.save();
      total += producto.price * item.quantity;

      productosProcesados.push({
        title: producto.title,
        quantity: item.quantity,
        price: producto.price
      });
    } else {
      productosNoProcesados.push(producto.title);
    }
  }

  const ticket = await TicketModel.create({
    code: generarCodigoUnico(),
    amount: total,
    purchaser: usuario.email
  });

  const aceptaHtml = req.headers.accept?.includes("text/html");

  if (aceptaHtml) {
    
    const productosProcesadosPlano = productosProcesados.map(p => ({ ...p }));
const productosNoProcesadosPlano = [...productosNoProcesados];

    return res.render("ticket", {
      ticket: ticket.toObject(),
      productosProcesados,
      productosNoProcesados
    });
  } else {
    return res.status(200).json({
      mensaje: "Compra procesada",
      ticket,
      productosProcesados: productosProcesadosPlano,
  productosNoProcesados: productosNoProcesadosPlano
    });
  }
};