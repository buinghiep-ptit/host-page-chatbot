import { config } from './config';
import './chatbot-widget.css';

export function ChatbotWidget() {
  const { chatbotUrl, tenantId } = config;

  if (!tenantId) return null;

  const dialogSrc =
    `${chatbotUrl}/ai-agent/sdk/?tenant_id=${encodeURIComponent(tenantId)}` +
    `&isCustomBotInfo=true&isAllowExpandBot=true&isStream=true`;
  const bubbleSrc = `${chatbotUrl}/ai-agent/sdk/bubble`;

  return (
    <div id="chatbot-root">
      <div className="chatbot-dialog">
        <iframe src={dialogSrc} title="Chatbot dialog" frameBorder={0} scrolling="no" />
      </div>
      <div className="chatbot-bubble">
        <iframe
          src={bubbleSrc}
          title="Chatbot bubble"
          style={{ display: 'none' }}
          frameBorder={0}
          scrolling="no"
        />
      </div>
    </div>
  );
}
