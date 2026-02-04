const express = require("express");
const todo = require("./router/todos");
const connectdb = require("./config/controller");
const app = express();
require("dotenv").config();

app.use(express.json());
app.use(todo);
connectdb();

app.listen(process.env.PORT, () => {
  console.log("running");
});
