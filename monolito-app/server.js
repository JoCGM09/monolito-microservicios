
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/", authRoutes);
app.use("/", orderRoutes);
app.use("/", notificationRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Monolito corriendo en http://localhost:${PORT}`));
