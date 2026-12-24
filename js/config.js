// 環境設定。換環境時只改這個檔案。

const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";

// backend 的網址：在自己的電腦上開發時連本機的 backend，其他情況連正式環境的。
export const API_BASE_URL = isLocal
  ? "http://localhost:5180"
  : "https://lkk-t-forum-backend.onrender.com";

// Google 登入用的 OAuth 用戶端 ID。這是公開的值，不是秘密。
// 要跟 backend 的設定 GOOGLE_CLIENT_ID 一樣。
export const GOOGLE_CLIENT_ID =
  "1064555433465-4g397t5os9md9pv829ftgkg7pakol22m.apps.googleusercontent.com";
