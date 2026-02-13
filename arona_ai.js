/**
 * ARONA AI BRAIN v2.0 - Powered by Gemini
 * File này chứa logic để kết nối với Gemini API và xử lý các lệnh đặc biệt.
 */

// --- BƯỚC 1: Mô phỏng Backend Call đến Gemini API ---
// Trong thực tế, bạn sẽ gọi đến một server của bạn, và server đó sẽ gọi Gemini API với API Key an toàn.
// KHÔNG BAO GIỜ đặt API Key ở phía client (trình duyệt).
async function callGeminiAPI(message) {
    console.log(`[Gemini] Sending to API: "${message}"`);

    // --- BƯỚC 3: GỌI TỚI BACKEND CỦA BẠN ---
    // Thay 'http://localhost:3000/ask-gemini' bằng URL server của thầy nếu khác.
    try {
        const response = await fetch('http://localhost:3000/ask-gemini', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: message })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Lỗi từ server:", errorData.error);
            return `Xin lỗi Sensei, hệ thống kết nối với não bộ trung tâm đang gặp sự cố... (Lỗi: ${response.status})`;
        }
        const data = await response.json();
        return data.text;
    } catch (error) {
        console.error("Không thể kết nối tới backend server:", error);
        return "Arona không thể kết nối đến server của Sensei. Thầy kiểm tra lại xem server đã chạy chưa nhé!";
    }
}


const AronaAI = {
    name: "Arona",
    currentVersion: "1.5", // Mặc định là 1.5

    // Dữ liệu trả lời cho các phiên bản Offline (1.0 và 1.5)
    knowledgeBase: {
        "1.0": [
            { keys: ["chào", "hi", "hello", "alo"], ans: ["Chào Sensei!", "Sensei đã đến rồi ạ!", "Arona chào thầy!"] },
            { keys: ["tên", "là ai", "who"], ans: ["Em là Arona, AI điều hành của Shittim Chest."] },
            { keys: ["làm gì", "chức năng"], ans: ["Em hỗ trợ Sensei quản lý công việc tại Kivotos ạ."] },
            { keys: ["buồn", "chán", "mệt"], ans: ["Sensei cố lên! Em sẽ bật nhạc cho thầy nhé?", "Đừng buồn mà Sensei..."] },
            { keys: ["vui", "hạnh phúc", "tốt"], ans: ["Thật tuyệt vời! ♪", "Em cũng thấy vui lây luôn ạ!"] },
            { keys: ["yêu", "thích", "love"], ans: ["Ehehe... Em cũng thích Sensei lắm! ❤"] },
            { keys: ["ăn", "đói"], ans: ["Sensei nhớ ăn uống đầy đủ nhé! Đừng bỏ bữa đó."] },
            { keys: ["ngủ", "sleep"], ans: ["Chúc Sensei ngủ ngon ạ! Zzz...", "Thầy nghỉ ngơi đi nhé."] }
        ],
        "1.5": [
            { keys: ["chào", "hi", "hello", "alo"], ans: ["Chào mừng Sensei trở lại Schale! Hôm nay chúng ta có nhiều việc phải làm đó ạ. ✨", "Arona đã đợi Sensei mãi! Thầy có khỏe không ạ? ♪", "Kính chào Sensei! Hệ thống Shittim Chest đã sẵn sàng phục vụ!"] },
            { keys: ["tên", "là ai", "who"], ans: ["Em là Arona, siêu AI thông minh và dễ thương nhất Kivotos (tự phong)! Hehe.", "Em là thư ký riêng của Sensei trong chiếc máy tính bảng này ạ!"] },
            { keys: ["làm gì", "chức năng", "help"], ans: ["Em có thể giúp thầy quản lý học sinh, xem lịch trình, hoặc đơn giản là trò chuyện cho đỡ buồn ạ!", "Nhiệm vụ của em là hỗ trợ Sensei giải cứu Kivotos! Và nhắc thầy nộp báo cáo nữa..."] },
            { keys: ["buồn", "chán", "mệt", "áp lực"], ans: ["Sensei vất vả rồi... Hãy nghỉ ngơi một chút đi ạ. Arona sẽ pha trà (ảo) cho thầy nhé? 🍵", "Đừng lo lắng, dù có chuyện gì xảy ra thì Arona và các học sinh vẫn luôn bên cạnh thầy mà! ❤"] },
            { keys: ["vui", "hạnh phúc", "tốt", "tuyệt"], ans: ["Nghe thầy nói vậy em thấy phấn khởi quá đi! ✨", "Hôm nay đúng là một ngày đẹp trời phải không Sensei? ♪"] },
            { keys: ["yêu", "thích", "love", "cute", "dễ thương"], ans: ["Oa... Sensei nói vậy làm em ngại quá... (///)", "Em biết mà! Ai cũng thích Arona hết! Nhưng em thích Sensei nhất! ❤"] },
            { keys: ["ăn", "đói", "cơm"], ans: ["Sensei muốn ăn gì nào? Bento cửa hàng tiện lợi hay đến Cafe? 🍱", "Đừng làm việc khi bụng đói nhé Sensei, sẽ không tốt cho sức khỏe đâu!"] },
            { keys: ["ngủ", "sleep", "khuya"], ans: ["Đã muộn rồi sao? Sensei mau đi ngủ đi ạ, giữ gìn sức khỏe là quan trọng nhất!", "Oyasumi Sensei! Hẹn gặp lại thầy vào ngày mai nhé! 🌙"] },
            { keys: ["thông minh", "giỏi"], ans: ["Tất nhiên rồi ạ! Em là AI xịn xò nhất mà! ✨", "Được Sensei khen là niềm vinh dự của em!"] },
            { keys: ["ngốc", "dở", "kém"], ans: ["Muuu! Sensei xấu tính! Em dỗi đấy! 💢", "Em đang cố gắng mà... Thầy đừng trêu em nữa..."] }
        ]
    },

    defaultResponses: {
        "1.0": ["Em không hiểu.", "Thầy nói lại được không?", "Dữ liệu không tồn tại."],
        "1.5": ["Hmm... Câu này khó quá, để em tra Google... à nhầm, tra dữ liệu Schale đã!", "Sensei nói gì cơ? Em đang mải ăn bánh dâu tây...", "Em chưa được lập trình để trả lời câu này, nhưng em sẽ ghi nhớ nó!", "Chủ đề này thú vị đấy, nhưng em chưa hiểu lắm..."]
    },

    setVersion(v) {
        this.currentVersion = v;
        console.log(`[Arona] Switched to version ${v}`);
        
        // Thông báo trong chat
        const chatBody = document.getElementById('chat-body');
        if(chatBody) {
            const msgDiv = document.createElement('div');
            msgDiv.style.textAlign = 'center';
            msgDiv.style.margin = '10px 0';
            msgDiv.style.fontSize = '0.8rem';
            msgDiv.style.color = '#999';
            msgDiv.innerText = `--- Đã chuyển sang Arona v${v} ---`;
            chatBody.appendChild(msgDiv);
            chatBody.scrollTop = chatBody.scrollHeight;
        }
    },

    analyze(message, version) {
        const rules = this.knowledgeBase[version];
        const lowerMsg = message.toLowerCase();
        
        for (const rule of rules) {
            // Kiểm tra xem tin nhắn có chứa từ khóa nào không
            const match = rule.keys.some(key => lowerMsg.includes(key));
            if (match) {
                // Trả về một câu trả lời ngẫu nhiên trong danh sách
                return rule.ans[Math.floor(Math.random() * rule.ans.length)];
            }
        }
        return null;
    },

    /**
     * Xử lý tin nhắn từ người dùng, ưu tiên các lệnh hệ thống trước khi hỏi Gemini.
     * @param {string} message 
     * @returns {Promise<string>} 
     */
    async reply(message) {
        if (!message) return "...";
        
        const lowerMsg = message.toLowerCase().trim();

        // --- ƯU TIÊN 1: XỬ LÝ LỆNH HỆ THỐNG ĐẶC BIỆT (CLIENT-SIDE) ---
        // Các lệnh này thực thi hành động trên trang web, không cần AI
        
        // 1. Xem giờ
        if (lowerMsg.includes("mấy giờ") || lowerMsg.includes("thời gian")) {
            const now = new Date();
            return `Bây giờ là ${now.toLocaleTimeString('vi-VN')} ạ! Sensei nhớ chú ý thời gian nhé.`;
        }

        // 2. Mở/Tắt nhạc
        if (lowerMsg.includes("mở nhạc") || lowerMsg.includes("phát nhạc")) {
            const playBtn = document.getElementById('play-pause-btn');
            if (playBtn && playBtn.innerHTML.includes('fa-play')) {
                playBtn.click();
                return "Đã mở nhạc cho Sensei rồi ạ! Quẩy lên nào! 🎧";
            }
            return "Nhạc đang mở rồi mà Sensei? ♪";
        }
        if (lowerMsg.includes("tắt nhạc") || lowerMsg.includes("dừng nhạc")) {
            const playBtn = document.getElementById('play-pause-btn');
            if (playBtn && playBtn.innerHTML.includes('fa-pause')) {
                playBtn.click();
                return "Đã tắt nhạc ạ. Không gian yên tĩnh...";
            }
            return "Đang không có nhạc mà Sensei?";
        }

        // 3. Kiểm tra Pyroxene
        if (lowerMsg.includes("tiền") || lowerMsg.includes("pyroxene") || lowerMsg.includes("đá")) {
            const amount = document.getElementById('pyroxene-count') ? document.getElementById('pyroxene-count').innerText : "0";
            return `Sensei đang có ${amount} Pyroxene. Hãy tiết kiệm để đón học sinh mới nhé! 💎`;
        }
        
        // --- ƯU TIÊN 2: XỬ LÝ THEO PHIÊN BẢN AI ---
        
        // Phiên bản 2.0 (Gemini - Đang nâng cấp)
        if (this.currentVersion === "2.0") {
            try {
                // Vẫn thử gọi API, nếu được thì tốt, không thì báo đang nâng cấp
                const geminiResponse = await callGeminiAPI(lowerMsg);
                return `[v2.0 Beta]: ${geminiResponse}`;
            } catch (error) {
                return "Arona v2.0 đang được nâng cấp hệ thống máy chủ... Sensei vui lòng sử dụng bản v1.5 tạm thời nhé! (Lỗi kết nối)";
            }
        }

        // Phiên bản 1.0 và 1.5 (Rule-based)
        const response = this.analyze(message, this.currentVersion);
        if (response) {
            return response;
        } else {
            // Trả về câu mặc định nếu không khớp từ khóa nào
            const defaults = this.defaultResponses[this.currentVersion];
            return defaults[Math.floor(Math.random() * defaults.length)];
        }
    }
};

// Xuất ra console để biết đã load xong
console.log("Arona AI Module Loaded Successfully!");

// --- COMMAND CENTER (Ctrl+K) ---
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const overlay = document.getElementById('cmd-overlay');
        const input = document.querySelector('.cmd-input');
        
        if (overlay) {
            overlay.classList.toggle('open');
            if (overlay.classList.contains('open') && input) {
                setTimeout(() => input.focus(), 100);
            }
        }
    }
    
    // Đóng bằng Escape
    if (e.key === 'Escape') {
        const overlay = document.getElementById('cmd-overlay');
        if (overlay) overlay.classList.remove('open');
    }
});

// Đóng CMD khi nhấp ra ngoài
document.addEventListener('click', (e) => {
    const overlay = document.getElementById('cmd-overlay');
    const cmdBox = document.querySelector('.cmd-box');
    
    if (overlay && overlay.classList.contains('open') && cmdBox && !cmdBox.contains(e.target)) {
        overlay.classList.remove('open');
    }
}, true);