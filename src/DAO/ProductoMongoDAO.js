import Product from "./models/product.model.js";

export class ProductoMongoDAO {
  async crear(data) {
    return await Product.create(data);
  }

  async obtenerPorId(id) {
    return await Product.findById(id);
  }

  async obtenerTodos(paginateOptions = {}) {
    return await Product.paginate({}, paginateOptions);
  }

  async obtenerPorCategoria(categoria, paginateOptions = {}) {
    return await Product.paginate({ category: categoria }, paginateOptions);
  }

  async actualizar(id, data) {
    return await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async eliminar(id) {
    return await Product.findByIdAndDelete(id);
  }
}