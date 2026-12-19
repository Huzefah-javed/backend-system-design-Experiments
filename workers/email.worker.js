import { client, redisConnect } from "../configs/redis.config.js";
import { sendEmail } from "../utils/sendEmail.js";

async function emailWorker() {
  await redisConnect();
  while (true) {
    try {
      const job = await client.brPop("EmailQueue", 0);

      const emailData = JSON.parse(job.element);

      await sendEmail(emailData);
    } catch (err) {
      console.error("Worker error:", err);
    }
  }
}

emailWorker();
