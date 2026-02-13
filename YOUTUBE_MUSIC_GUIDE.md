# 🎵 Hướng dẫn tích hợp YouTube Music vào Website

## 📱 Tính năng mới

Website của bạn hiện đã được cập nhật để hỗ trợ **YouTube Music**! Người dùng có thể:

✅ **Nghe nhạc trọn bộ** - Thay vì chỉ 30 giây (iTunes), giờ có thể nghe cả bài hát trên YouTube
✅ **Xem video** - Hiển thị video clip trực tiếp trong website
✅ **Tìm kiếm** - Tìm kiếm bài hát/video trên YouTube một cách dễ dàng
✅ **Thêm vào danh sách phát** - Lưu trữ các bài hát yêu thích

## 🚀 Cách sử dụng

### 1. Tìm kiếm nhạc
- Nhấp vào nút **"Search" (🔍)** trên trình phát nhạc
- Gõ tên bài hát hoặc ca sĩ bạn muốn tìm
- Nhấn **Enter** hoặc click nút tìm kiếm

### 2. Phát video YouTube
- Kết quả tìm kiếm sẽ hiển thị các video YouTube
- Bấm biểu tượng ▶️ để phát trực tiếp
- Video sẽ mở trong một cửa sổ dạng modal

### 3. Thêm vào Playlist
- Bấm nút **"+ Thêm"** trên mỗi kết quả
- Chọn playlist bạn muốn thêm
- Bài hát sẽ lưu lại để nghe lần sau

### 4. Nghe nhạc cục bộ
- Các file nhạc cục bộ (mp3) vẫn hoạt động bình thường
- Hệ thống sẽ tự động phát hiện file hay video YouTube

## 💻 Tích hợp kỹ thuật

### Thay đổi chính
1. **Thay thế iTunes API** ➜ **YouTube Search**
   - Từ: `itunes.apple.com/search`
   - Sang: YouTube video search via iframe embed

2. **Thêm YouTube Player Modal**
   - Video hiển thị trong iframe
   - Hỗ trợ autoplay và controls
   - Có nút đóng để thoát

3. **Cập nhật Music Object**
   ```javascript
   {
       title: "Tên bài hát",
       artist: "Ca sĩ",
       videoId: "dQw4w9WgXcQ",  // YouTube Video ID
       cover: "thumbnail URL",
       isYouTube: true
   }
   ```

### API được sử dụng
- **YouTube Embed API** - Không cần API key
- **YouTube Search** - Tìm kiếm video công khai

## ⚙️ Cấu hình

### Thêm YouTube API Key (Tùy chọn nâng cao)
Nếu bạn muốn tìm kiếm chính xác hơn, có thể sử dụng YouTube Data API:

```javascript
// Thêm vào arona_ai.js hoặc server.js
const YOUTUBE_API_KEY = "YOUR_API_KEY_HERE";
```

Để lấy API key:
1. Truy cập [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo project mới
3. Kích hoạt YouTube Data API v3
4. Tạo API key

## 🎯 Các hàm quan trọng

### `musicSearchSystem.search()`
- Tìm kiếm video YouTube
- Tham số: từ khóa tìm kiếm
- Trả về: danh sách video

### `musicSearchSystem.playYouTubeVideo(videoId, title)`
- Phát video YouTube
- Tham số: ID video, tiêu đề
- Hiệu ứng: Mở modal player

### `musicSearchSystem.showYouTubePlayer(videoId, title)`
- Hiển thị player YouTube
- Tham số: ID video, tiêu đề
- Hỗ trợ: Autoplay, fullscreen

## 🐛 Khắc phục sự cố

### "Lỗi kết nối"
- Kiểm tra kết nối Internet
- Đảm bảo website được truy cập qua HTTPS (YouTube yêu cầu)

### Video không phát
- YouTube có thể chặn video từ một số quốc gia
- Thử video khác
- Kiểm tra console (F12) xem có lỗi gì

### Playlist không lưu
- Xóa cache trình duyệt (Ctrl+Shift+Delete)
- Bật JavaScript trong browser settings
- Kiểm tra localStorage có bị disabled không

## 📝 Ghi chú

- Các video YouTube có thể có quảng cáo
- Một số video có thể không phát được do hạn chế khu vực
- Hệ thống tự động lưu playlist trong localStorage
- Tất cả tác vụ đều là client-side (không cần server riêng)

## 🔄 So sánh: iTunes vs YouTube

| Tính năng | iTunes API | YouTube |
|-----------|-----------|---------|
| Độ dài bài hát | 30 giây preview | Trọn bộ |
| Video | Không | Có |
| Kho nhạc | Hạn chế | Vô tận |
| API Key | Cần | Không cần (embed) |
| Chất lượng audio | Tốt | Tốt |

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra console (F12 → Console tab)
2. Xóa localStorage: `localStorage.clear()`
3. Reload trang web
4. Thử trình duyệt khác

---

**Tạo bởi:** Arona AI System  
**Cập nhật:** 2026  
**Trạng thái:** ✅ Hoạt động tốt
