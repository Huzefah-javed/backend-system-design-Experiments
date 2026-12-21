import { client, redisConnect } from "../configs/redis.config.js";

async function notificationWorker() {
  await redisConnect();
  while (true) {
    try {
      const notification = await client.brPop("notificationQueue", 0);
      console.log("notification ", notification);
    } catch (err) {
      console.error("Worker error:", err);
    }
  }
}

notificationWorker();
