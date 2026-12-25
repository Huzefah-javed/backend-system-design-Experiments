import { client, redisConnect } from "../configs/redis.config.js";
import { sendEmail } from "../utils/sendEmail.js";

async function generalWorker() {
  await redisConnect();
  const processingKey = `generalQueue:processing:${process.env.workerName}`;

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const processing = async () => {
    try {
      const isAnyTaskRemainForProcessing = await client.lRange(
        processingKey,
        0,
        -1,
      );
      let task;
      if (isAnyTaskRemainForProcessing.length > 0) {
        task = isAnyTaskRemainForProcessing[0];
      } else {
        task = await client.brPopLPush("generalQueue", processingKey, 0);
      }
      const job = JSON.parse(task.element || task);
      if (job.type === "email") {
        // throw new Error();
        await sendEmail(job);
      } else if (job.type === "notification") {
        console.log("notification ", job);
      }
      if (isAnyTaskRemainForProcessing) await client.rPop(processingKey);
      return true;
    } catch (error) {
      return false;
    }
  };

  while (true) {
    let res = await processing(true);
    if (!res) {
      console.log("Job failed");
      let retries = 3;
      while (retries >= 0) {
        console.log("trying time: ", process.env.workerName, " : ", retries);
        await sleep(2000 * retries);
        let response = await processing();
        if (response) break;
        retries--;
      }
      if (retries <= 0) {
        console.log("Now it is consider as official failure");
        await client.rPop(processingKey);
      }
    }

    // now i will  push that in DLQ it is officially consider as failure

    // console.error("Worker error:", err);
    // }
  }
}

generalWorker();
