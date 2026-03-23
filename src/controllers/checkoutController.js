const { processCheckout } = require("../services/checkoutService");

async function checkout(req, res) {
  try {
    const result = await processCheckout(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      message: "No se pudo procesar el checkout",
      error: error.message
    });
  }
}

module.exports = {
  checkout
};
