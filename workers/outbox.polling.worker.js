import {
  client,
  idempotent_ms,
  redisConnect,
} from "../configs/redis.config.js";
import { outboxAdaptor } from "../adapter/outbox.adaptor.js";
import { dbConnects } from "../configs/db.config.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function outBoxPollingWorker() {
  try {
    await dbConnects();
    await redisConnect();
    while (true) {
      await sleep(2000);
      const outboxes = await outboxAdaptor.fetch();
      const outboxIds = [];
      outboxes.forEach(async (outbox) => {
        const outBoxId = outbox._id.toString();
        try {
          const outboxProcess = await client.get(
            `idempotent:outbox:${outBoxId}`,
          );
          if (outboxProcess === "sent") return outboxIds.push(outBoxId);

          if (outbox.type === "notification" && outbox.notification) {
            await client.lPush(
              "notificationQueue",
              JSON.stringify(outbox.notification),
              {
                EX: idempotent_ms,
              },
            );
            outboxIds.push(outBoxId);
          }
          if (outbox.type === "email" && outbox.email) {
            await client.lPush("emailQueue", JSON.stringify(outbox.email));
            await client.set(`idempotent:outbox:${outBoxId}`, "sent", {
              EX: idempotent_ms,
            });
            outboxIds.push(outBoxId);
          }
          if (outbox.type === "both") {
            if (outboxProcess !== "partial") {
              await client.lPush(
                "notificationQueue",
                JSON.stringify(outbox.notification),
              );

              await client.set(`idempotent:outbox:${outBoxId}`, "partial", {
                EX: idempotent_ms,
              });
            }
            await client.lPush("emailQueue", JSON.stringify(outbox.email));
            await client.set(`idempotent:outbox:${outBoxId}`, "sent", {
              EX: idempotent_ms,
            });
            outboxIds.push(outBoxId);
          }
        } catch (err) {
          console.error("polling Worker polling operation err :", err);
        }
      });
      console.log(outboxIds);
      //   await outboxAdaptor.updateStatus(outboxIds);
    }
  } catch (err) {
    console.error("polling Worker error:", err);
  }
}

outBoxPollingWorker();
