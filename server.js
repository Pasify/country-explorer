import http from "node:http";
import { handleRequest } from "./controller.js";
const PORT = process.env.PORT || 3000;

const server = http.createServer(handleRequest);
server.listen(PORT, () => {
  console.log(`server is running on localhost:${PORT}`);
});
