const todoModel = require("../config/schema");

exports.getallTodos = async (req, res) => {
  const data = await todoModel.find({});
  res.json({ msg: "Todo running", data });
};

exports.addtodo = async (req, res) => {
  try {
    const data = await todoModel.create(req.body);
    res.json({ msg: "added todos", data });
  } catch (error) {
    res.json({ err: error.message }).status(404);
  }
};

exports.updatetodo = async (req, res) => {
  try {
    const data = await todoModel.findByIdAndUpdate(req.params.id, req.body);
    res.json({ msg: "Edit mapping", data });
  } catch (error) {
    res.json({ err: error.message }).status(404);
  }
};

exports.droptodo = async (req, res) => {
  try {
    await todoModel.findByIdAndDelete(req.params.id);
    res.json({ msg: "deleted" });
  } catch (error) {
    res.json({ err: error.message }).status(404);
  }
};
