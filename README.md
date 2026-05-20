# Moments Diary

一個可放在 GitHub Pages 公開的靜態日記網站，可紀錄事件、心情、天氣、相片，並產生分享文字給朋友。

## 功能

- 新增、刪除日記
- 心情與天氣選擇
- 相片上載及預覽
- 本機瀏覽器儲存 localStorage
- 一鍵分享 / 複製分享文字
- 深色 / 淺色模式
- 手機及桌面自適應

## GitHub Pages 部署方法

1. 建立一個新的 GitHub repository，例如 `moments-diary`
2. 上載 `index.html`, `style.css`, `script.js`, `README.md`
3. 到 repository 的 **Settings**
4. 點選 **Pages**
5. Source 選擇 **Deploy from a branch**
6. Branch 選擇 `main`，Folder 選 `/root`
7. 儲存後等待 GitHub 產生網址

## 注意

這是純前端版本，日記資料只會儲存在使用者自己的瀏覽器。如果要做到登入、跨裝置同步、朋友帳戶及真正私隱權限，需要加入 Firebase 或 Supabase。
