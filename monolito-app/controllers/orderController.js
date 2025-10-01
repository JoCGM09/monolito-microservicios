import { nanoid } from "nanoid";
import db from "../utils/db.js";

export const createOrder = async (req, res) => {
  const { product } = req.body;
  if (!product) {
    return res.status(400).json({ error: "Producto requerido" });
  }
  const order = { id: nanoid(), product, user: req.user.username };
  db.data.orders.push(order);
  db.data.notifications.push({
    id: nanoid(),
    message: `Orden creada para ${req.user.username}: ${product}`,
  });
  await db.write();
  res.json({ message: "Orden creada", order });
};

export const getOrders = (req, res) => {
  const orders = db.data.orders.filter((o) => o.user === req.user.username);
  res.json(orders);
};
