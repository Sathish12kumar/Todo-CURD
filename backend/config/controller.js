const mongoose = require("mongoose");

const connectdb = () => {
  mongoose
    .connect(process.env.DB_URL)
    .then(() => {
      console.log("connect");
    })
    .catch((e) => console.log(e));
};

module.exports = connectdb;
