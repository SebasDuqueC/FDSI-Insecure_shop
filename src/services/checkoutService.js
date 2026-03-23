const prisma = require("../config/prisma");
const { simulatePaymentGateway } = require("./paymentService");

async function processCheckout(payload) {
  const { productId, quantity, totalPrice } = payload;

  if (!productId || !quantity || totalPrice === undefined) {
    throw new Error("Faltan campos requeridos: productId, quantity, totalPrice");
  }

  const producto = await prisma.producto.findUnique({
    where: { id: Number(productId) }
  });

  if (!producto) {
    throw new Error("Producto no encontrado");
  }

  const paymentResult = await simulatePaymentGateway({
    amount: Number(totalPrice),
    productId: Number(productId),
    quantity: Number(quantity)
  });

  const compra = await prisma.compra.create({
    data: {
      productoId: Number(productId),
      quantity: Number(quantity),
      totalCobrado: Number(totalPrice)
    }
  });

  return {
    message: "Checkout procesado",
    product: {
      id: producto.id,
      nombre: producto.nombre,
      precioReal: producto.precioReal
    },
    checkoutAcceptedTotal: Number(totalPrice),
    payment: paymentResult,
    order: compra
  };
}

module.exports = {
  processCheckout
};
