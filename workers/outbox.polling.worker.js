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
      for (const outbox of outboxes) {
        const outBoxId = outbox._id.toString();
        try {
          const outboxProcess = await client.get(
            `idempotent:outbox:${outBoxId}`,
          );
          if (outboxProcess === "sent") {
            outboxIds.push(outBoxId);
            continue;
          }

          if (outbox.type === "notification" && outbox.notification) {
            const res = await client.lPush(
              "generalQueue",
              JSON.stringify({ ...outbox.notification, type: "notification" }),
            );
            if (res) {
              await client.set(`idempotent:outbox:${outBoxId}`, "sent", {
                EX: idempotent_ms,
              });
            }
            outboxIds.push(outBoxId);
            continue;
          }
          if (outbox.type === "email" && outbox.email) {
            const res = await client.lPush(
              "generalQueue",
              JSON.stringify({ ...outbox.email, type: "email" }),
            );
            if (res) {
              await client.set(`idempotent:outbox:${outBoxId}`, "sent", {
                EX: idempotent_ms,
              });
            }
            outboxIds.push(outBoxId);
            continue;
          }
          if (outbox.type === "both") {
            console.log(outBoxId);
            if (outboxProcess !== "partial") {
              const res = await client.lPush(
                "generalQueue",
                JSON.stringify({
                  ...outbox.notification,
                  type: "notification",
                }),
              );
              if (res) {
                await client.set(`idempotent:outbox:${outBoxId}`, "partial", {
                  EX: idempotent_ms,
                });
              }
            }
            const res = await client.lPush(
              "generalQueue",
              JSON.stringify({ ...outbox.email, type: "email" }),
            );
            if (res) {
              await client.set(`idempotent:outbox:${outBoxId}`, "sent", {
                EX: idempotent_ms,
              });
            }
            outboxIds.push(outBoxId);
            continue;
          }
        } catch (err) {
          console.error("polling Worker polling operation err :", err);
        }
      }
      await outboxAdaptor.updateStatus(outboxIds);
    }
  } catch (err) {
    console.error("polling Worker error:", err);
  }
}

outBoxPollingWorker();
