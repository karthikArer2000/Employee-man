
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import records from "./routes/record.js";
import { connectDB } from "./db/connection.js";

dotenv.config({ path: "./db/.env" });

const PORT = process.env.PORT || 5050;

const app = express();

app.use(cors());
app.use(express.json());

app.use("/record", records);

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};

startServer();
