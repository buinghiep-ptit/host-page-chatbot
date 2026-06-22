/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_CHATBOT_URL: string;
  readonly VITE_TENANT_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
