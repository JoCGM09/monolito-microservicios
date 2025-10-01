import db from "../utils/db.js";

export const getNotifications = (req, res) => {
  res.json(db.data.notifications);
};
