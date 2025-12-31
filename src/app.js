const express = require("express");
const cors = require("cors");

const arContentRoutes = require("./routes/arContent.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/ar-content", arContentRoutes);

module.exports = app;
