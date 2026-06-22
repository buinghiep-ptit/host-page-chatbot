import { config } from './config';
import './chatbot-widget.css';

export function ChatbotWidget() {
  const { chatbotUrl, tenantId } = config;

  const dialogSrc =
    `${chatbotUrl}/ai-agent/sdk/?tenant_id=${encodeURIComponent(tenantId)}` +
    `&isCustomBotInfo=true&isAllowExpandBot=true&isStream=true`;
  const bubbleSrc = `${chatbotUrl}/ai-agent/sdk/bubble`;

  if (!tenantId) return null;

  return (
    <div id="chatbot-root">
      <div className="chatbot-dialog">
        <iframe src={dialogSrc} title="chatbot" frameBorder={0} scrolling="no" />
      </div>
      <div className="chatbot-bubble">
        <iframe
          src={bubbleSrc}
          title="chatbot"
          style={{ display: 'none' }}
          frameBorder={0}
          scrolling="no"
        />
      </div>
    </div>
  );
}
