const dotenv = require("dotenv");

dotenv.config();

module.exports = {
  PORT: process.env.PORT,
  MONGODB_CONNECTION_URL: process.env.MONGODB_CONNECTION_URL,
  DATABASE_NAME: process.env.DATABASE_NAME,
};
