import { createApp } from "./app";
import { connectToDb } from "./config/db.config";
import { Env } from "./config/env.config";


export const createServer = async () => {
  try {
    console.log("Trying to connect database...");

    await connectToDb();

    const app = createApp();

    app.listen(Env.PORT, () => {
      console.log(`Server is listening on port: http://localhost:${Env.PORT}`);
    });
  } catch (error) {
    console.log("Failed to start server");
    process.exit(1);
  }
};

createServer()