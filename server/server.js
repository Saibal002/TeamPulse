
import { app } from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, () => {
  console.log("--------------------------------");
  console.log(" TeamPulse API is running");
  console.log(` Environment: ${env.NODE_ENV}`);
  console.log(` Port: ${env.PORT}`);
  console.log(` URL: http://localhost:${env.PORT}`);
  console.log("--------------------------------");
});

const shutdown = (signal) => {
  console.log(`\n${signal} received. Shutting down...`);

  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });

  setTimeout(() => {
    console.error("Forced shutdown.");
    process.exit(1);
  }, 10000).unref();
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
