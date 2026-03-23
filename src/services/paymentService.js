async function simulatePaymentGateway({ amount, productId, quantity }) {
  return {
    gateway: "FakePaymentGateway",
    status: "APPROVED",
    chargedAmount: amount,
    reference: `PAY-${Date.now()}`,
    detail: `Cobro aceptado para producto ${productId} x${quantity}`
  };
}

module.exports = {
  simulatePaymentGateway
};
