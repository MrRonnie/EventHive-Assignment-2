import app from "./app";
const port = 5000;
const main = async () => {
  app.listen(port, () => {
    console.log(`The Express server is running on the port ${port}`);
  });
};

main();
