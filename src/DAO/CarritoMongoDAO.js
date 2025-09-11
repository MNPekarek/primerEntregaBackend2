import Cart from "./models/cart.model.js";

export class CarritoMongoDAO {
  async crear() {
    return await Cart.create({});
  }

  async obtenerPorId(id) {
    return await Cart.findById(id).populate("products.product");
  }

  async agregarProducto(cid, pid, quantity) {
    return await Cart.findByIdAndUpdate(
      cid,
      { $push: { products: { product: pid, quantity } } },
      { new: true }
    );
  }

  async eliminarProducto(cid, pid) {
    const cart = await Cart.findById(cid);
    if (!cart) return null;

    cart.products = cart.products.filter(item => item.product.toString() !== pid);
    await cart.save();
    return cart;
  }

  async eliminarCarrito(cid) {
    return await Cart.findByIdAndDelete(cid);
  }

  async obtenerPorUsuario(userId) {
  return await Cart.findOne({ user: userId });
}
}