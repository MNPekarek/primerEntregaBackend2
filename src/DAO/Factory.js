import { UsuarioMongoDAO } from "./UsuarioMongoDAO.js";
import { ProductoMongoDAO } from "./ProductoMongoDAO.js";
import { CarritoMongoDAO } from "./CarritoMongoDAO.js";


export class DAOFactory {
  static getUsuarioDAO() {
    return new UsuarioMongoDAO();
  }
   static getProductoDAO() {
    return new ProductoMongoDAO();
  }

  static getCarritoDAO() {
    return new CarritoMongoDAO();
  }
}


 

