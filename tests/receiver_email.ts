import dotenv from "dotenv";
import path from "path";
import { ReceiverClient } from "@receiverdotemail/sdk";

// load .env from project root
dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});

console.log("Receiver API key loaded:", Boolean(process.env.RECEIVER_API_KEY));

// Initialize Receiver
export const receiver = new ReceiverClient({
  apiKey: process.env.RECEIVER_API_KEY,
});
