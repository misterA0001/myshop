const express = require("express");
const cors = require("cors");

const pos = require("./routes/pos");
const inventory = require("./routes/inventory");
const attendance = require("./routes/attendance");
const cameras = require("./routes/cameras");
const payments = require("./routes/payments");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/pos", pos);
app.use("/inventory", inventory);
app.use("/attendance", attendance);
app.use("/cameras", cameras);
app.use("/payments", payments);

app.listen(4000, () => console.log("Server running on port 4000"));