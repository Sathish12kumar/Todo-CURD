const express = require("express");
const {
  getallTodos,
  addtodo,
  updatetodo,
  droptodo,
} = require("../controller/todoController");
const roter = express.Router();

roter.get("/", getallTodos);
roter.post("/add", addtodo);
roter.put("/todo/:id", updatetodo);
roter.delete("/delete/:id", droptodo);

module.exports = roter;
