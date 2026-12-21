import { client, redisConnect } from "../configs/redis.config.js";
import { sendEmail } from "../utils/sendEmail.js";

async function emailWorker() {
  await redisConnect();
  while (true) {
    try {
      const email = await client.brPop("emailQueue", 0);
      console.log("email ", email);
      await sendEmail(email);
    } catch (err) {
      console.error("Worker error:", err);
    }
  }
}

emailWorker();
