
import dotenv from "dotenv";
dotenv.config({ path: "./db/.env" });

import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.ATLAS_URI;

if (!uri) {
    throw new Error("ATLAS_URI is missing. Check your .env file.");
}

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});

let db;

const connectDB = async () => {
    try {
        await client.connect();

        await client.db("admin").command({ ping: 1 });

        db = client.db("employees");

        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.error("Database connection failed:", error);
        throw error;
    }
};

export { connectDB };

export default {
    collection: (...args) => {
        if (!db) {
            throw new Error("Database is not connected yet.");
        }
        return db.collection(...args);
    },
};
