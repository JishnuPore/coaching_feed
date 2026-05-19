import "dotenv/config";
import express from "express";
import http from "http";
import cors from "cors";
import connectDB from "./src/config/db.js";
import feedRoutes from "./src/routes/feedRoutes.js";
import { init } from "./src/socket/socket.js";

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

connectDB();

init(server);

app.use("/feed", feedRoutes);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
