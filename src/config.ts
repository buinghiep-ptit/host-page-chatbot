// Single source of truth for the host's env constants.
// The host "already has" the tenantId — here it is hardcoded via env.
export const config = {
  chatbotUrl: import.meta.env.VITE_APP_CHATBOT_URL,
  tenantId: import.meta.env.VITE_TENANT_ID,
} as const;
