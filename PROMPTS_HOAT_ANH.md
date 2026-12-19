# Hình cho hoạt ảnh: chớp mắt và nói

Mỗi nhân vật cần thêm **2 hình**, sửa từ hình `_normal` đã có:

| File | Nội dung |
|---|---|
| `dao_blink.png`, `mieu_blink.png`, `tuyet_blink.png`, `cuu_blink.png` | Nhắm mắt |
| `dao_talk.png`, `mieu_talk.png`, `tuyet_talk.png`, `cuu_talk.png` | Há miệng đang nói |

## Quan trọng nhất: hình phải KHỚP TỪNG ĐIỂM ẢNH với hình gốc

Game đặt hình mới chồng khít lên hình gốc rồi bật/tắt rất nhanh. Chỉ cần lệch 1 chút là nhân vật sẽ bị "giật". Vì vậy:

1. **Tải hình gốc lên ChatGPT** (ví dụ `dao_normal.png`), đừng yêu cầu vẽ mới.
2. Dùng chức năng **sửa ảnh / chọn vùng** (bấm vào ảnh → chọn công cụ tô vùng), chỉ tô **vùng mắt** (hoặc **vùng miệng**).
3. Dán prompt bên dưới.

### Prompt nhắm mắt (tô vùng mắt)
> Edit only the selected eye area: close both eyes gently in a natural blink, same art style, same line weight and colors. Do not change anything else. Keep exact same canvas size, character position and transparent background.

### Prompt nói (tô vùng miệng)
> Edit only the selected mouth area: open the mouth slightly as if speaking, a small rounded open mouth, same art style and colors. Do not change anything else. Keep exact same canvas size, character position and transparent background.

## Lưu ý
- Kích thước ảnh phải giống hệt ảnh gốc. Gửi bất kỳ kích thước nào cũng được, Claude sẽ tự chỉnh về đúng cỡ của game.
- Nếu ChatGPT vẽ lại cả người (tóc, tay bị đổi), hãy bảo: *"chỉ sửa vùng đã chọn, giữ nguyên toàn bộ phần còn lại"*.
- Thiếu hình nào cũng không sao, game tự bỏ qua hoạt ảnh đó.
- Xong thì nén cả 8 hình thành 1 file zip và gửi cho Claude.
