# 🎬 YouTube Music Integration - Quick Start

## ✨ Tính năng đã thêm vào

### 1. YouTube Video Search
```javascript
// Tìm kiếm video YouTube trực tiếp từ website
musicSearchSystem.search()
```

### 2. Full-Length Music Playback
- Thay vì preview 30 giây từ iTunes
- Giờ có thể phát trọn bộ bài hát từ YouTube

### 3. Video Embed Player
- Hiển thị video YouTube trong modal
- Hỗ trợ autoplay, fullscreen
- Người dùng có thể tương tác trực tiếp

### 4. Add to Playlist (YouTube)
```javascript
playlistManager.addSongToPlaylist(playlistId, {
    title: "Bài hát",
    artist: "Ca sĩ",
    videoId: "abc123xyz", // YouTube Video ID
    cover: "thumbnail URL",
    isYouTube: true
})
```

## 🎯 Cách bắt đầu

### Bước 1: Mở Music Player
1. Tìm biểu tượng 🔍 trên Music Player
2. Nhấp để mở modal tìm kiếm

### Bước 2: Tìm kiếm
```
Gõ: "Constant Moderato Mitsukiyo"
Nhấn Enter hoặc click 🔍
```

### Bước 3: Chọn bài hát
- Kết quả sẽ hiển thị video từ YouTube
- Nhấp ▶️ để phát
- Hoặc nhấp "+ Thêm" để lưu vào playlist

## 📊 So sánh

### Trước (iTunes API)
```
❌ Chỉ 30 giây preview
❌ Không có video
❌ Kho nhạc hạn chế
✅ Chất lượng ổn định
```

### Sau (YouTube Integration)
```
✅ Trọn bộ bài hát
✅ Có video (music video, lyric video)
✅ Kho nhạc vô tận
✅ Chất lượng tốt
✅ Không cần API Key riêng
```

## 🔧 Hàm chính

### 1. Search Music
```javascript
musicSearchSystem.search();
// Tìm kiếm dựa trên input field
```

### 2. Play YouTube Video
```javascript
musicSearchSystem.playYouTubeVideo('dQw4w9WgXcQ', 'Never Gonna Give You Up');
// Phát video YouTube
```

### 3. Add to Playlist
```javascript
musicSearchSystem.showAddToPlaylist(
    title, 
    artist, 
    videoId, 
    thumbnail
);
// Hiển thị popup chọn playlist
```

### 4. Load Song (Auto-detect)
```javascript
loadSong(0); // Nếu isYouTube=true, sẽ phát video
            // Nếu không, phát file audio
```

## 💡 Ví dụ sử dụng

### Thêm bài hát YouTube vào playlist bằng code
```javascript
const song = {
    title: "Hôm nay là một ngày tuyệt vời",
    artist: "Arona",
    videoId: "abc123xyz",
    cover: "https://img.youtube.com/vi/abc123xyz/hqdefault.jpg",
    isYouTube: true
};

playlistManager.addSongToPlaylist('default', song);
```

### Phát video trực tiếp
```javascript
musicSearchSystem.playYouTubeVideo('dQw4w9WgXcQ', 'Rick Astley - Never Gonna Give You Up');
```

### Thêm vào danh sách phát bằng UI
1. Tìm kiếm nhạc
2. Bấm "+ Thêm" 
3. Chọn playlist từ dropdown
4. ✅ Xong!

## 🌐 Yêu cầu

- ✅ Kết nối Internet
- ✅ HTTPS (YouTube embed yêu cầu)
- ✅ JavaScript enabled
- ✅ Trình duyệt hiện đại (Chrome, Firefox, Safari, Edge)

## ⚡ Troubleshooting

### Problem: "Không tìm thấy video"
**Solution:**
- Kiểm tra tên bài hát/ca sĩ
- Thử tìm từng phần (ví dụ: chỉ tên ca sĩ)
- Đảm bảo kết nối Internet

### Problem: "Video không phát"
**Solution:**
- Video có thể bị chặn ở quốc gia của bạn
- Thử video khác
- Kiểm tra F12 → Console tab → xem lỗi

### Problem: "Playlist không lưu"
**Solution:**
```javascript
// Xóa localStorage
localStorage.clear();

// Reload trang
location.reload();
```

## 📝 Cấu trúc dữ liệu

### Song Object (Local Audio)
```javascript
{
    id: 'song1',
    title: 'Tên bài hát',
    artist: 'Ca sĩ',
    src: 'file.mp3',        // File path
    cover: 'image.jpg',
    lyrics: [{time: 0, text: "Lời"}],
    maps: {}                // Rhythm game data
}
```

### Song Object (YouTube Video)
```javascript
{
    id: 'yt_song1',
    title: 'Tên bài hát',
    artist: 'Ca sĩ',
    videoId: 'abc123xyz',   // YouTube ID
    cover: 'thumbnail.jpg',
    isYouTube: true,        // Cờ để nhận biết
    lyrics: []              // Tùy chọn
}
```

## 🚀 Nâng cao

### Lấy YouTube API Key (Tùy chọn)
1. Truy cập: https://console.cloud.google.com/
2. Tạo project mới
3. Enable YouTube Data API v3
4. Tạo API key

### Sử dụng API Key để tìm kiếm chính xác
```javascript
async searchWithAPI(query) {
    const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?
        q=${encodeURIComponent(query)}
        &type=video
        &part=snippet
        &maxResults=20
        &key=${YOUR_API_KEY}`
    );
    return await response.json();
}
```

## 📞 Support

Các tính năng liên quan:
- **Music Search**: Tìm kiếm YouTube
- **Music Player**: Phát nhạc/video
- **Playlist Manager**: Quản lý danh sách phát
- **Favorite System**: Yêu thích bài hát
- **Lyrics Display**: Hiển thị lời bài hát

## ✅ Checklist

- [x] YouTube Search Integration
- [x] Full-length Music Playback
- [x] Video Embed Player
- [x] Playlist Support
- [x] Thumbnail Caching
- [x] UI Updates
- [x] Error Handling
- [ ] YouTube API Key Support (Optional)
- [ ] Advanced Search Filters (Future)
- [ ] Download Option (Future)

---

**Version:** 2.0 (YouTube Edition)  
**Last Updated:** 2026-01-27  
**Status:** ✅ Production Ready
