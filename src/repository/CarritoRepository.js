export class CarritoRepository {
  constructor(dao) {
    this.dao = dao;
  }

  crearCarrito() {
    return this.dao.crear();
  }

  obtenerPorId(id) {
    return this.dao.obtenerPorId(id);
  }

  agregarProductoAlCarrito(cid, pid, quantity) {
    return this.dao.agregarProducto(cid, pid, quantity);
  }

  eliminarProductoDelCarrito(cid, pid) {
    return this.dao.eliminarProducto(cid, pid);
  }

  eliminarCarrito(cid) {
    return this.dao.eliminarCarrito(cid);
  }

    obtenerPorUsuario(userId) {
    return this.dao.obtenerPorUsuario(userId);
  }

  obtenerOCrearPorUsuario(userId) {
    return this.obtenerPorUsuario(userId).then(carrito => {
      if (carrito) return carrito;
      return this.dao.crear({ user: userId, products: [] });
    });
  }
}

