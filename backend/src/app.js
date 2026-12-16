require("dotenv").config(); // first, the config files below read process.env
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectedToDB = require("./config/database.config");
const { corsOptions } = require("./config/cors.config");
const blockForeignOrigins = require("./middlewares/origin.middleware");
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");
const routes = require("./routes");

connectedToDB();
const app = express();

app.use(cors(corsOptions));
app.use(blockForeignOrigins);
app.use(express.json());
app.use(express.text({ type: ["text/plain", "application/json"] }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(routes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
