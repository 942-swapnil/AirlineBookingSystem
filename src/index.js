// Implement dotenv
// require("dotenv").config({ path : "./.env"})

const { ServerConfig, Logger } = require("./config/");
const connection = require("./db");
const app = require("./app");

// MongoDB connection
connection()
  .then(() => {
    app.listen(ServerConfig.PORT, () => {
      console.log(`Server running at ${ServerConfig.PORT}`);
      //   Logger.info(`Server running at ${ServerConfig.PORT}`, "index.js", {});
    });
  })
  .catch((err) => {
    console.log((err, "Database not connected "));
  });
