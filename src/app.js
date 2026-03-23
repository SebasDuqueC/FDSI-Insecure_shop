const express = require("express");
const checkoutRoutes = require("./routes/checkoutRoutes");

const app = express();

app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.use("/", checkoutRoutes);

module.exports = app;
