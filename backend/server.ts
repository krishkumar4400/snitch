import "dotenv/config";
import http from "http";
import app from "./src/app.js";
import env from "./src/config/env.js";

const port = env.PORT;

const server = http.createServer(app);

server.listen(port, () => {
  console.log(`Server is up and running on port ${port}`);
});
