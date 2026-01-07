# To-Do List Demo

一個使用 Vanilla JavaScript 和 Axios 開發的待辦事項管理應用。

## 功能特點

### 用戶認證
- 用戶註冊
- 用戶登入
- 登出功能
- Token 驗證

### 待辦事項管理
- 新增待辦事項
- 標記完成/未完成
- 刪除待辦事項
- 即時同步

### UI/UX 特色
- 現代化漸層背景設計
- 響應式布局（支援手機與桌面）
- Tab 切換介面
- 即時狀態提示
- 流暢的動畫效果
- 表單驗證

## 技術棧

- HTML5
- CSS3（Grid、Flexbox、漸層、動畫）
- JavaScript (ES6+)
- Axios
- Parcel 打包工具

## 安裝與運行

### 安裝依賴
```bash
npm install
# 或
yarn install
```

### 開發模式
```bash
npm run dev
# 或
yarn dev
```

應用將在 `http://localhost:1234` 運行

### 生產構建
```bash
npm run build
# 或
yarn build
```

## 使用說明

### 1. 註冊帳號
- 點擊「註冊」分頁
- 輸入 Email、暱稱和密碼
- 點擊「註冊」按鈕
- 註冊成功後會自動跳轉到登入頁面

### 2. 登入
- 在「登入」分頁輸入 Email 和密碼
- 點擊「登入」按鈕
- 登入成功後即可使用待辦事項功能

### 3. 管理待辦事項
- **新增**：在輸入框輸入待辦事項，點擊「新增」
- **完成**：點擊待辦事項前的核取方塊
- **刪除**：點擊待辦事項右側的「刪除」按鈕

### 4. 其他功能
- **檢查登入**：驗證當前登入狀態
- **登出**：清除登入資訊並返回登入頁面

## API 端點

應用連接到 `https://todoo.5xcamp.us` API

- `POST /users` - 註冊
- `POST /users/sign_in` - 登入
- `DELETE /users/sign_out` - 登出
- `GET /check` - 驗證 token
- `GET /todos` - 獲取待辦事項列表
- `POST /todos` - 新增待辦事項
- `PATCH /todos/:id/toggle` - 切換完成狀態
- `DELETE /todos/:id` - 刪除待辦事項

## 專案結構

```
To-do/
├── index.html      # 主頁面（包含 HTML 結構和 CSS 樣式）
├── app.js          # JavaScript 邏輯
├── package.json    # 專案依賴配置
└── README.md       # 專案說明文件
```

## 瀏覽器支援

- Chrome（推薦）
- Firefox
- Safari
- Edge

## License

MIT
