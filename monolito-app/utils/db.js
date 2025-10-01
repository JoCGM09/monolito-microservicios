import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

const adapter = new JSONFile("db.json");
const db = new Low(adapter, { users: [], orders: [], notifications: [] });
await db.read();

export default db;
