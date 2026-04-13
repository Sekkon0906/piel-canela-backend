import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.resolve(__dirname, "../.env") });

import app from "./app.js";
import { connectMongo } from "./infrastructure/database/mongo.js";

await connectMongo();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🛍️  pielCanelaStore backend corriendo en puerto ${PORT}`));
console.log("MONGO_URI:", process.env.MONGO_URI);
