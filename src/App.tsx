import './App.css';
import { config } from './config';
import { ChatbotWidget } from './ChatbotWidget';

export default function App() {
  return (
    <>
      <header className="host-header">
        Host Portal Demo
        <span className="badge">tenantId: {config.tenantId}</span>
      </header>

      <main className="host-main">
        <div className="host-card">
          <h2>Trang chủ Portal</h2>
          <p>
            Đây là một trang host giả lập. Chatbot widget được nhúng qua iframe ở
            góc dưới bên phải, nhận <code>tenantId</code> cố định từ biến môi
            trường <code>VITE_TENANT_ID</code>.
          </p>
        </div>
        <div className="host-card">
          <h2>Nội dung mẫu</h2>
          <p>
            Host không gọi API hay đăng nhập. Nó chỉ truyền tenantId xuống iframe
            chatbot tại <code>{config.chatbotUrl}</code>.
          </p>
        </div>
      </main>

      <ChatbotWidget />
    </>
  );
}
