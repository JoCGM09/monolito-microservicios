import express from "express";
import axios from "axios";
import amqp from "amqplib";

import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { nanoid } from "nanoid";

const app = express();
app.use(express.json());

const db = new Low(new JSONFile("db.json"), { orders: [] });
await db.read();

let channel;
async function connectRabbit() {
  const conn = await amqp.connect("amqp://rabbitmq:5672");
  channel = await conn.createChannel();
  await channel.assertQueue("notifications");
}
await connectRabbit();

app.post("/orders", async (req, res) => {
  const token = req.headers.authorization;
  const auth = await axios
    .get("http://auth:4001/validate", { headers: { Authorization: token } })
    .catch(() => null);

  if (!auth?.data.valid) return res.status(401).json({ error: "Token inválido" });

  const { product } = req.body;
  const order = { id: nanoid(), product, user: auth.data.user.username };
  db.data.orders.push(order);
  await db.write();

  // Publicar evento en RabbitMQ
  const message = JSON.stringify({
    user: auth.data.user.username,
    product,
    text: `Orden creada para ${auth.data.user.username}: ${product}`,
  });
  channel.sendToQueue("notifications", Buffer.from(message));

  res.json({ message: "Orden creada", order });
});

app.get("/orders", (req, res) => {
  res.json(db.data.orders);
});

app.listen(4002, () => console.log("Orders service en 4002"));
