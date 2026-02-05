const express = require("express");
const todo = require("./router/todos");
const connectdb = require("./config/controller");
const cors = require("cors");
const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());
app.use(todo);
// app.use()
connectdb();

app.listen(process.env.PORT, () => {
  console.log("running");
});
