import { client, redisConnect } from "../configs/redis.config.js";

async function emailWorker() {
  await redisConnect();
  while (true) {
    try {
      const job = await client.brPop("EmailQueue", 0);

      const emailData = JSON.parse(job.element);

      // await sendEmail(emailData);
      console.log(emailData);
      console.log(`Email sent to ${emailData.email}`);
    } catch (err) {
      console.error("Worker error:", err);
    }
  }
}

emailWorker();
