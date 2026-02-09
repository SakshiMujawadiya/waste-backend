const express = require("express");
const cors = require("cors");

const addressRoutes = require("./routes/address.routes");
const collectionRoutes = require("./routes/collection.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/addresses", addressRoutes);
app.use("/api/collections", collectionRoutes);

app.use(errorHandler);

module.exports = app;
