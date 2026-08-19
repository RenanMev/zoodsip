/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FAKE_SIP?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
