import { DAOFactory } from "../DAO/Factory.js";
import { UsuarioRepository } from "../repository/UsuarioRepository.js";

const usuarioDAO = DAOFactory.getUsuarioDAO();
export const usuarioService = new UsuarioRepository(usuarioDAO);