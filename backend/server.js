const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const path = require("path");
const mongoose = require('mongoose');

const app = express();
const server = http.createServer(app);
app.use(cors());

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
    },
});

mongoose.connect('mongodb://localhost:27017/chat', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const messageSchema = new mongoose.Schema({
    text: String,
    from: String,
    timestamp: Number
});

const Message = mongoose.model('Message', messageSchema);

io.on("connection", (socket) => {
  console.log("✅ socket connected:", socket.id);

  socket.on("user-message", (message) => {
    const text = typeof message === "string" ? message : message?.text || "";
    const payload = { text, from: socket.id, timestamp: Date.now() };
    const message1 = new Message(payload);
    message1.save()
        .then(() => {
            io.emit("server-message", payload);
        })
        .catch(err => {
            console.error("Error saving message:", err);
        });
  });

  socket.on("disconnect", () => {
    console.log("❌ socket disconnected:", socket.id);
  });
});

app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get(/.*/, (req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
