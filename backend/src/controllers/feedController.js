import Feed from "../models/Feed.js";
import redis from "../config/redis.js";
import { getIO } from "../socket/socket.js";

export const getFeeds = async (req, res) => {
  try {
    const cached = await redis.get("feeds");
    if (cached) {
      return res.json(JSON.parse(cached));
    }

    const feeds = await Feed.find().sort({ createdAt: -1 });
    await redis.set("feeds", JSON.stringify(feeds));

    res.json(feeds);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch feeds" });
  }
};

export const createFeed = async (req, res) => {
  try {
    const feed = await Feed.create(req.body);
    await redis.del("feeds");

    getIO().emit("new-feed", feed);

    res.status(201).json(feed);
  } catch (error) {
    res.status(500).json({ error: "Failed to create feed" });
  }
};
