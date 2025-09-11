import express from "express";
import Product from "../DAO/models/product.model.js";
import { TicketModel } from "../DAO/models/ticket.model.js";
import { requireAuth } from "../config/middleware/auth.js";

const viewsRouter = express.Router();

viewsRouter.get("/", async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;

    const data = await Product.paginate({}, { limit, page, lean: true });
    const products = data.docs;
    delete data.docs;

    const links = [];

    for(let i = 1 ; i <= data.totalPages; i++){
      links.push({ text: i, link: `?limit=${limit}&page=${i}` });
    }

    res.render("home", { products, links, user: req.user });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

viewsRouter.get("/cart", (req, res) => {
  res.render("cart");
});

viewsRouter.get("/realtimeproducts", async (req, res) => {
  try {
    const products = await Product.find().lean(); 
    
    res.render("realTimeProducts", { products, isRealtime: true });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

viewsRouter.get("/ticket/:tid", async (req, res) => {
  try {
    const ticket = await TicketModel.findById(req.params.tid).lean();
    if (!ticket) return res.status(404).send("Ticket no encontrado");

    res.render("ticket", { ticket });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});
viewsRouter.get("/register", (req, res) => res.render("register"));
viewsRouter.get("/login", (req, res) => res.render("login"));
viewsRouter.get("/restablecer", (req, res) => res.render("restablecer"));
viewsRouter.get("/restablecer/:token", (req, res) => {
  res.render("nueva-password", { token: req.params.token });
});
viewsRouter.get("/reset-password", (req, res) => {
  const token = req.query.token;
  res.render("nueva-password", { token });
});
viewsRouter.get("/perfil", requireAuth, (req, res) => {
  res.render("perfil", { user: req.user });
});

export default viewsRouter;



