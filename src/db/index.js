const mongoose = require("mongoose");
const {
  MONGODB_CONNECTION_URL,
  DATABASE_NAME,
} = require("../config/server-config");

const connection = async () => {
  try {
    await mongoose.connect(`${MONGODB_CONNECTION_URL}/${DATABASE_NAME}`);
  } catch (err) {
    console.log("err", err);
  }
};

module.exports = connection;
