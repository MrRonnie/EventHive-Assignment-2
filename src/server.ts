import app from "./app";
import { testConnection } from "./config/db";
import config from "./config/env";

const main = async () => {
  await testConnection();

  app.listen(config.port, () => {
    console.log(`The Express server is running on the port ${config.port}`);
  });
};

main();
