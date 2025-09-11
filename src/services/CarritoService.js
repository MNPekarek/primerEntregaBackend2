import { DAOFactory } from "../DAO/Factory.js";
import { CarritoRepository } from "../repository/CarritoRepository.js";

const carritoDAO = DAOFactory.getCarritoDAO();
export const carritoService = new CarritoRepository(carritoDAO);