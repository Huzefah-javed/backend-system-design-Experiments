import express from "express";
import { dbConnects } from "./configs/db.config.js";
import { config } from "dotenv";
import { error } from "./middlewares/error.middleware.js";
import { mainRouter } from "./routers/main.routers.js";
import { redisConnect } from "./configs/redis.config.js";
import cookieParser from "cookie-parser";
import { fork } from "node:child_process";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

config();
app.use(cookieParser());
app.use(mainRouter);
app.use(error);

await dbConnects();
await redisConnect();

fork("./workers/general.worker.js", [], {
  env: { ...process.env, workerName: "worker1" },
});
fork("./workers/general.worker.js", [], {
  env: { ...process.env, workerName: "worker2" },
});
fork("./workers/outbox.polling.worker.js");

app.listen(process.env.PORT, () => {
  console.log("server runs....", process.env.PORT);
});
