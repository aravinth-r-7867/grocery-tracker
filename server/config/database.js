import mongoose from "mongoose";
import "dotenv/config";

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "grocery-tracker"
        });
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
}

function getDB() {
    if (mongoose.connection.readyState !== 1) {
        throw new Error("Database not initialized. Call connectDB first.");
    }
    return mongoose.connection.db;
}

export { connectDB, getDB };


    
