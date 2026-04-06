import dotenv from "dotenv";
import mongoose from "mongoose";
import { createServer } from "http";
import { Server } from "socket.io";
// RESTART TRIGGER: 2026-02-16T18:49:00
import app from "./app.js";
import Chat from "./models/Chat.js";
import Message from "./models/Message.js";
import dns from "dns";
import projectPlanRoutes from "./routes/projectPlanRoutes.js";

dotenv.config();


// ===================== DNS & Node Fix for SRV =====================
// Force Node to use public DNS servers (Google + Cloudflare)
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
// Force IPv4 resolution to avoid Node + Atlas SRV issues
dns.setDefaultResultOrder("ipv4first");

const port = process.env.PORT || 5000;
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : "*",
    methods: ["GET", "POST"],
    credentials: true
  }
});

app.set("io", io); // Make io accessible in routes if needed

app.use("/api/project-plans", projectPlanRoutes);

io.on("connection", (socket) => {


  socket.on("join_chat", (room) => {
    socket.join(room);

  });

  socket.on("send_message", async (data) => {
    // data: { chatId, senderId, text, participants }
    const { chatId, senderId, text } = data;

    // Save to DB
    try {
      const newMessage = new Message({ chatId, senderId, text });
      await newMessage.save();

      // Update Chat lastMessage
      await Chat.findByIdAndUpdate(chatId, {
        lastMessage: {
          text,
          sender: senderId,
          timestamp: new Date()
        },
        updatedAt: new Date()
      });

      // Emit to room (excluding sender)
      socket.to(chatId).emit("receive_message", newMessage);
    } catch (err) {

    }
  });

  socket.on("disconnect", () => {

  });
});

async function checkInternetConnection() {
  return new Promise((resolve) => {
    dns.lookup('google.com', (err) => {
      if (err && err.code === "ENOTFOUND") {
        resolve(false);
      } else {
        resolve(true);
      }
    });
  });
}

async function start() {
  try {
    const isOnline = await checkInternetConnection();
    if (!isOnline) {
      console.error("\n==============================================================");
      console.error("❌ NO INTERNET CONNECTION DETECTED");
      console.error("   The server cannot connect to the MongoDB Atlas database.");
      console.error("   Please check your network connection and try again.");
      console.error("==============================================================\n");
      // Optional: process.exit(1); if you want to stop the server
      // For now, we'll let it try to connect, but the seller is warned.
    }

    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("MONGO_URI not provided");
    }

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000, // Reduced to fail faster if no net
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 2,
      connectTimeoutMS: 10000,
    });

    console.log("Connected to MongoDB successfully");
    app.set("mongoConnected", true);


    httpServer.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    if (err.message.includes("buffering timed out") || err.message.includes("querySrv ETIMEOUT")) {
      console.error("   (This is likely due to poor or no internet connection)");
    }
  }
}

start();

