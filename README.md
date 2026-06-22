# host-demo

Demo host app nhúng FTEL chatbot widget qua iframe, truyền `tenantId` cố định
qua env. Tái hiện đúng pattern trong `aichatbot-cms`
(`chatbot-dragable.jsx` + relay vanilla JS trong `index.html` +
`chatbot-sdk/style.css`), nhưng không cần đăng nhập / gọi API.

## Cấu hình

`.env`:

```
VITE_APP_CHATBOT_URL=http://localhost:9000
VITE_TENANT_ID=demo-tenant-0001
```

- `VITE_APP_CHATBOT_URL` — URL app chatbot widget (dev: `localhost:9000`).
  Chỉ gồm scheme+host+port, **không** có path/dấu `/` cuối: relay trong
  `index.html` so sánh nó với `event.origin` (luôn là origin) và dùng làm
  `targetOrigin` cho `postMessage` — có path sẽ làm rớt message âm thầm.
- `VITE_TENANT_ID` — tenantId set cứng mà host truyền xuống iframe.

## Chạy

```bash
yarn install
yarn dev      # http://localhost:5173
```

App chatbot widget phải đang chạy tại `VITE_APP_CHATBOT_URL` thì iframe mới load.

## Cách hoạt động

- `src/ChatbotWidget.tsx` render 2 iframe (bubble + dialog) trỏ tới widget,
  dialog kèm `?tenant_id=<VITE_TENANT_ID>&isCustomBotInfo=true&isAllowExpandBot=true&isStream=true`.
- `index.html` chứa script vanilla JS lắng nghe `message` từ widget origin và
  relay/điều khiển bubble + dialog (`INIT_CHAT`, `TOGGLE_CHAT`, `MAXIMIZE_CHAT`,
  `MINIMIZE_CHAT`).
