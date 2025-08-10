const express = require("express");
const cors = require("cors");
const path = require("path");
const productRoute = require("./routes/productRoute");
const orderRoute = require("./routes/orderRouter");
const serveFrontend = require("./routes/serveFrontend");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// API routes
app.use(productRoute);
app.use(orderRoute);

// Healthcheck route (for keep-alive ping)
app.get("/api/healthcheck", (req, res) => {
  res.status(200).send("OK");
});

// Static frontend build
const frontendPath = path.join(__dirname, "./dist");
app.use(express.static(frontendPath));

app.get("/", serveFrontend);
app.get("/jeans", serveFrontend);
app.get("/polo", serveFrontend);
app.get("/tshirts", serveFrontend);
app.get("/panjabi", serveFrontend);
app.get("/watches", serveFrontend);
app.get("/shoes", serveFrontend);
app.get("/add-product", serveFrontend);
app.get("/checkout", serveFrontend);
app.get("/login", serveFrontend);
app.get("/product/:id", serveFrontend);
app.get("/orders/alls", serveFrontend);

// Keep-alive ping every 5 minutes
setInterval(() => {
  fetch("http://localhost:500/api/healthcheck")
    .then(() => console.log("Pinged self to keep alive"))
    .catch(err => console.error("Ping failed", err));
}, 5 * 60 * 1000);

const port = 5000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
