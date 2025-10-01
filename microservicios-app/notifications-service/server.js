import express from "express";
import amqp from "amqplib";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { nanoid } from "nanoid";

const app = express();
app.use(express.json());

const db = new Low(new JSONFile("db.json"), { notifications: [] });
await db.read();

async function consumeRabbit() {
  const conn = await amqp.connect("amqp://rabbitmq:5672");
  const channel = await conn.createChannel();
  await channel.assertQueue("notifications");

  channel.consume("notifications", async (msg) => {
    if (msg !== null) {
      const data = JSON.parse(msg.content.toString());
      db.data.notifications.push({ id: nanoid(), ...data });
      await db.write();
      console.log("Notificación recibida:", data);
      channel.ack(msg);
    }
  });
}
await consumeRabbit();

app.get("/notifications", (req, res) => {
  res.json(db.data.notifications);
});

app.listen(4003, () => console.log("Notifications service en 4003"));
