/**
 * c:\Users\Lenovo\OneDrive\Desktop\my_pofolio\realtime-chat.js
 * Logic phía client cho tính năng chat real-time.
 */

const globalChatSystem = {
    socket: null,
    modal: null,
    messagesEl: null,
    form: null,
    input: null,
    isConnected: false,

    init() {
        // Kết nối tới server Socket.IO
        // Lưu ý: Đảm bảo server.js đang chạy
        try {
            this.socket = io();
            this.isConnected = true;
        } catch (e) {
            console.error("Không thể kết nối Socket.IO:", e);
            return;
        }

        this.modal = document.getElementById('global-chat-modal');
        this.messagesEl = document.getElementById('global-chat-messages');
        this.form = document.getElementById('global-chat-form');
        this.input = document.getElementById('global-chat-input');

        if (!this.form) return;

        // Xử lý gửi tin nhắn
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.input.value && this.socket) {
                this.socket.emit('chat message', this.input.value);
                this.input.value = '';
            }
        });

        // Lắng nghe tin nhắn từ server
        this.socket.on('chat message', (msg) => {
            this.addMessage(msg);
        });
    },

    toggle() {
        if (!this.modal) this.init(); // Init nếu chưa
        if (this.modal) this.modal.classList.toggle('open');
        if (this.modal.classList.contains('open')) {
            setTimeout(() => this.input.focus(), 100);
        }
    },

    close() {
        if (this.modal) this.modal.classList.remove('open');
    },

    addMessage(msg) {
        const item = document.createElement('div');
        const isMe = msg.id === this.socket.id;
        const isSystem = msg.type === 'system';
        
        item.className = `social-msg ${isMe ? 'me' : 'peer'}`;
        if (isSystem) item.style.cssText = "background: #f0f9ff; color: #666; text-align: center; width: 100%; max-width: 100%; font-style: italic; font-size: 0.85rem;";
        
        let content = '';
        if (!isSystem) {
            content += `<div style="font-size:0.75rem; font-weight:bold; margin-bottom:2px; color:${isMe ? '#e0f2fe' : 'var(--primary-blue)'}">${msg.user}</div>`;
        }
        content += `<div>${msg.text}</div>`;
        
        item.innerHTML = content;
        this.messagesEl.appendChild(item);
        this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
    }
};

// Khởi tạo khi trang tải xong
document.addEventListener('DOMContentLoaded', () => {
    globalChatSystem.init();
});