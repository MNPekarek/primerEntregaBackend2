import { DAOFactory } from "../DAO/Factory.js";
import { ProductoRepository } from "../repository/ProductoRepository.js";

const productoDAO = DAOFactory.getProductoDAO();
export const productoService = new ProductoRepository(productoDAO);