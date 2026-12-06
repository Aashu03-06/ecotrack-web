const Message = require("./models/Message");
const http = require("http");
const { Server } = require("socket.io");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const materialRoutes = require("./routes/materialRoutes");
const purchaseRequestRoutes = require("./routes/purchaseRequestRoutes");
const chatRoutes = require("./routes/chatRoutes");
const jwt = require("jsonwebtoken");
const PurchaseRequest = require("./models/PurchaseRequest");
const aiRoutes = require("./routes/aiRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/materials", materialRoutes);
app.use("/api/purchase-requests", purchaseRequestRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("EcoTrack Backend Server is Running!");
});

// Start Server
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

app.set("io", io);



io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("Authentication required"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    socket.userId = decoded.id || decoded._id;

    if (!socket.userId) {
      return next(new Error("Invalid user token"));
    }

    next();
  } catch (error) {
    next(new Error("Invalid or expired token"));
  }
});

io.on("connection", (socket) => {
  console.log("Authenticated user connected:", socket.userId);

  socket.on("joinRoom", async (requestId) => {
    try {
      const request = await PurchaseRequest.findById(requestId);

      if (!request) {
        return socket.emit("chatError", "Purchase request not found");
      }

      const isBuyer = request.buyer.toString() === socket.userId;
      const isSeller = request.seller.toString() === socket.userId;

      if (!isBuyer && !isSeller) {
        return socket.emit("chatError", "Unauthorized chat access");
      }

      socket.join(requestId);
      socket.emit("roomJoined", requestId);

    } catch (error) {
      socket.emit("chatError", "Unable to join chat");
    }
  });

  socket.on("sendMessage", async (data) => {
    try {
      const { requestId, message } = data;

      if (
        !requestId ||
        typeof message !== "string" ||
        !message.trim()
      ) {
        return;
      }

      const request = await PurchaseRequest.findById(requestId);

      if (!request) return;

      const isBuyer = request.buyer.toString() === socket.userId;
      const isSeller = request.seller.toString() === socket.userId;

      if (
        (!isBuyer && !isSeller) ||
        !socket.rooms.has(requestId)
      ) {
        return socket.emit("chatError", "Unauthorized message");
      }

      const receiver = isBuyer ? request.seller : request.buyer;

      const newMessage = await Message.create({
        roomId: requestId,
        sender: socket.userId,
        receiver,
        message: message.trim(),
      });

      const savedMessage = await Message.findById(newMessage._id)
        .populate("sender", "fullName");

      io.to(requestId).emit("receiveMessage", savedMessage);

    } catch (error) {
      console.log("Message error:", error.message);
      socket.emit("chatError", "Message could not be sent");
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.userId);
  });
});



const startServer = async () => {
  await connectDB();

  server.listen(PORT, () => {
    console.log(`EcoTrack Server running on port ${PORT}`);
  });
};

startServer();
