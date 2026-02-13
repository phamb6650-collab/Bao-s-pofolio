/**
 * c:\Users\Lenovo\OneDrive\Desktop\my_pofolio\server.js
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require("socket.io");
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const port = 3000;

// Cấu hình CORS để cho phép frontend (index.html) gọi API
app.use(cors());
app.use(express.json());
// Phục vụ các file tĩnh (html, css, js) từ thư mục hiện tại
app.use(express.static(__dirname));

// Kiểm tra API Key
const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : "";

if (!apiKey) {
    console.error("LỖI: Chưa cấu hình GEMINI_API_KEY trong file .env");
} else {
    console.log(`[System] API Key đã nạp: ${apiKey.substring(0, 8)}...`);
}

// Khởi tạo Gemini API
const genAI = new GoogleGenerativeAI(apiKey);

// Định nghĩa tính cách (System Instruction)
const ARONA_PERSONA = "Bạn là Arona, AI điều hành hệ thống Shittim Chest trong game Blue Archive. Bạn luôn vui vẻ, lạc quan, dễ thương và gọi người dùng là 'Sensei'. Hãy trả lời ngắn gọn, hữu ích và thêm các biểu tượng cảm xúc phù hợp (như ♪, ✨, ❤). Đừng trả lời quá dài dòng trừ khi cần thiết.";

// Cấu hình Model
const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash",
    systemInstruction: ARONA_PERSONA
});

// Endpoint nhận tin nhắn từ Momotalk
app.post('/ask-gemini', async (req, res) => {
    try {
        const { prompt } = req.body;
        
        if (!prompt) {
            return res.status(400).json({ error: "Vui lòng nhập nội dung tin nhắn" });
        }

        console.log(`[Sensei]: ${prompt}`);

        // Gọi Gemini
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log(`[Arona]: ${text}`);
        
        // Trả về kết quả cho frontend
        res.json({ text });

    } catch (error) {
        console.error("Lỗi Gemini API:", error);
        res.status(500).json({ error: "Arona đang bị chóng mặt... (Lỗi kết nối API)" });
    }
});

// --- SOCKET.IO: CHAT REAL-TIME ---
io.on('connection', (socket) => {
    console.log('[Socket] Sensei mới đã kết nối:', socket.id);

    // Gửi tin nhắn chào mừng
    socket.emit('chat message', {
        user: 'Arona',
        text: 'Chào mừng Sensei đến với kênh chat thế giới! Hãy giao lưu vui vẻ nhé! ♪',
        type: 'system'
    });

    // Lắng nghe tin nhắn từ client
    socket.on('chat message', (msg) => {
        // Phát lại cho tất cả mọi người (bao gồm người gửi)
        io.emit('chat message', {
            user: 'Sensei ' + socket.id.substring(0, 4), // Tạo tên ẩn danh
            text: msg,
            type: 'user',
            id: socket.id
        });
    });

    socket.on('disconnect', () => {
        console.log('[Socket] Một Sensei đã ngắt kết nối');
    });
});

server.listen(port, () => {
    console.log(`Server Arona (Socket.IO) đang chạy tại http://localhost:${port}`);
});
