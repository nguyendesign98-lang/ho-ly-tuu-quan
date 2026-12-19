# Danh sách hình ảnh cần nhờ ChatGPT vẽ

Đặt tất cả file vào thư mục `assets/` cạnh `index.html`, đúng tên file. Chưa có ảnh thì game tự hiện emoji thay thế.

**Phong cách chung (dán vào đầu mỗi prompt):**
> Anime 2D illustration, original character design, East Asian folklore theme, soft cel shading, warm lantern lighting, palette of deep plum, crimson and amber, clean line art.

**Nhân vật:** ảnh PNG nền trong suốt, khung dọc 3:4 (ví dụ 900×1200), nhân vật từ đầu đến hông, nhìn thẳng vào người xem, đứng sau một chiếc bàn gỗ. Mỗi nhân vật cần 4 biểu cảm, giữ nguyên trang phục và tư thế, chỉ đổi nét mặt:
- `_normal`: mỉm cười, tự tin
- `_happy`: cười tinh nghịch, nháy mắt
- `_drunk`: má đỏ, mắt lờ đờ, hơi nghiêng người
- `_lose`: gục xuống bàn, mắt xoáy, choáng váng

## 1. Tiểu Đào – Hồ Ly → `dao_normal.png`, `dao_happy.png`, `dao_drunk.png`, `dao_lose.png`
> A playful young fox spirit girl, orange-red fox ears and one fluffy tail, peach blossom hairpin, short red-and-white shrine-style kimono jacket, holding a small sake cup.

## 2. Miêu Nương → `mieu_normal.png`, `mieu_happy.png`, `mieu_drunk.png`, `mieu_lose.png`
> A mischievous cat-eared girl with calico (white, black, orange) hair, a bell choker, a lavender tea-house apron over a qipao-style top, sly grin, juggling two sake cups.

## 3. Tuyết Nữ → `tuyet_normal.png`, `tuyet_happy.png`, `tuyet_drunk.png`, `tuyet_lose.png`
> A calm snow spirit woman, long silver-white hair, pale blue eyes, layered white and ice-blue kimono with snowflake patterns, frost mist around her hands, elegant and cold.

## 4. Cửu Vĩ – Chủ Quán (boss) → `cuu_normal.png`, `cuu_happy.png`, `cuu_drunk.png`, `cuu_lose.png`
> A majestic nine-tailed fox matriarch, golden hair, nine large tails fanning behind her, black-and-gold ornate robe, full-moon halo, regal smirk, holding a large gourd of wine.

## 5. Nền quán → `bg_tavern.png` (khổ dọc 1080×1920)
> Interior of a mystical tavern hidden in a bamboo forest at night, round moon window, red paper lanterns, wooden shelves with sake jars, faint fox-fire wisps floating, cozy and mysterious, no characters, empty center area for a character.

## 6. Chén úp → `cup_hidden.png` (vuông 256×256)
> Overturned ceramic sake cup seen from the front, dark red glaze with a small gold fox crest, simple, game icon style, transparent background.

## Lưu ý
- Yêu cầu ChatGPT: "transparent background, PNG" cho nhân vật và chén.
- Muốn 4 biểu cảm giống hệt nhau, hãy tạo ảnh `_normal` trước, rồi bảo ChatGPT: "same character, same outfit and pose, only change the expression to …".
