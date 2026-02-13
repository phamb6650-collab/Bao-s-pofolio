# 🧪 TEST GUIDE - Hướng dẫn test YouTube Music

## 📋 Bước 1: Mở file test.html

1. Mở file `test.html` trong trình duyệt
2. Xem các nút test ở dưới đây

## ✅ Test Checklist

### Test 1️⃣: Video Database
```
Bấp nút "Test Database"
✅ Kỳ vọng: Thấy 6 video trong danh sách
```

### Test 2️⃣: YouTube Embed
```
Bấp nút "Test Embed"
✅ Kỳ vọng: Thấy video Rick Astley chạy
```

### Test 3️⃣: localStorage
```
Bấp nút "Test Storage"
✅ Kỳ vọng: Thấy dữ liệu được lưu
```

### Test 4️⃣: Search Function
```
1. Gõ "Rick" vào ô input
2. Bấp nút "Test Search"
✅ Kỳ vọng: Tìm thấy "Never Gonna Give You Up"
```

### Test 5️⃣: Play Video
```
Bấp nút "Play Test Video"
✅ Kỳ vọng: Mở modal với video Rick Astley
```

---

## 🎯 Test trên Website chính (index.html)

### Test Local Audio
```
1. Mở index.html
2. Bấp nút ▶️ Play trên Music Player
3. Chọn bài hát mặc định
4. Bấp ▶️ lại
✅ Kỳ vọng: Nghe được nhạc từ file MP3
```

### Test YouTube Search
```
1. Bấp nút 🔍 Search
2. Gõ: "Rick"
3. Xem kết quả
✅ Kỳ vọng: Thấy "Never Gonna Give You Up"
```

### Test YouTube Play
```
1. Tìm kiếm như trên
2. Bấp biểu tượng ▶️ (play icon)
3. Xem modal mở ra
✅ Kỳ vọng: Video phát autoplay
```

### Test Add to Playlist
```
1. Tìm kiếm video
2. Bấp nút "+ Thêm"
3. Chọn playlist
✅ Kỳ vọng: Thông báo "Đã thêm"
```

---

## 🐛 Nếu test FAIL

### Problem: "Cannot fetch YouTube"
**Solution**: Đã sửa, phải dùng test.html để kiểm tra

### Problem: "Video không mở"
**Solution**: 
- Kiểm tra console (F12)
- Xóa cache (Ctrl+Shift+Delete)
- Thử browser khác

### Problem: "localStorage error"
**Solution**:
- Kiểm tra private mode
- Cho phép cookies & storage
- Thử browser khác

### Problem: "Audio không chạy"
**Solution**:
- Kiểm tra file MP3 có bị move không
- Refresh trang (Ctrl+F5)
- Bật volume

---

## 📊 Expected Results

### Test.html Results
```
✅ 1. Database: 6 videos loaded
✅ 2. Embed: YouTube iframe renders
✅ 3. localStorage: Data saved/retrieved
✅ 4. Search: Filters work correctly
✅ 5. Play: Modal opens with video
```

### Index.html Results
```
✅ Local Audio: Play/Pause works
✅ YouTube Search: Results appear
✅ YouTube Play: Video in modal
✅ Add Playlist: Songs saved
✅ Reload: Playlist persists
```

---

## 🔍 Debug Console (F12)

### Check JavaScript
```javascript
// Kiểm tra video database
console.log(musicSearchSystem.videoDatabase)

// Kiểm tra có lỗi gì không
console.error()
```

### Clear Data
```javascript
// Xóa localStorage
localStorage.clear()

// Reload trang
location.reload()
```

---

## 📱 Browser Support

| Browser | Audio | Search | Video |
|---------|-------|--------|-------|
| Chrome | ✅ | ✅ | ✅ |
| Firefox | ✅ | ✅ | ✅ |
| Safari | ✅ | ✅ | ✅ |
| Edge | ✅ | ✅ | ✅ |

---

## ✨ Test Steps (Tóm tắt)

1. **Open test.html** → Click 5 test buttons
2. **If all ✅** → YouTube integration works!
3. **If any ❌** → Check console for errors
4. **If still fail** → Try different browser

---

## 🎵 Audio Files

Những file này sẽ được phát khi bấp Play:
- ✅ blue_archive.mp3 (Mặc định)
- ✅ Shoujo_Delight.mp3
- ✅ Luminous_memory.mp3
- ✅ usagi_flap.mp3

---

## 🚀 Ready to Test?

1. **Test.html first** → Kiểm tra basic functions
2. **Index.html next** → Test full integration
3. **Report bugs** → Nếu có lỗi

**Good luck! 🎵**
