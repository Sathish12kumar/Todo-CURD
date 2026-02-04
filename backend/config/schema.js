const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  name: { type: String, required: true },
  iscompleted: Boolean,
});

const todoModel = mongoose.model("todo", todoSchema);

module.exports = todoModel;
