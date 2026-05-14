import dotenv from "dotenv";
dotenv.config();

import { createServer } from "http";
import { Server } from "socket.io";
import { createApp } from "./createApp.js";
import { getCorsOptions } from "./config/corsOptions.js";
import { registerSocketHandlers } from "./socket/registerHandlers.js";

const PORT = process.env.PORT || 5000;

const app = createApp();
const server = createServer(app);

const io = new Server(server, {
  maxHttpBufferSize: 20e6,
  cors: getCorsOptions(),
});

registerSocketHandlers(io);

server.listen(PORT, () =>
  console.log(`Backend running at http://localhost:${PORT}`)
);
