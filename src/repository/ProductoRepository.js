export class ProductoRepository {
  constructor(dao) {
    this.dao = dao;
  }

  crearProducto(data) {
    return this.dao.crear(data);
  }

  obtenerPorId(id) {
    return this.dao.obtenerPorId(id);
  }

  listarProductos(paginateOptions) {
    return this.dao.obtenerTodos(paginateOptions);
  }

  listarPorCategoria(categoria, paginateOptions) {
    return this.dao.obtenerPorCategoria(categoria, paginateOptions);
  }

  actualizarProducto(id, data) {
    return this.dao.actualizar(id, data);
  }

  eliminarProducto(id) {
    return this.dao.eliminar(id);
  }
}