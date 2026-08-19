import type { CallService } from "./call-service";
import { FakeCallService } from "./fake-call-service";
import { TauriCallService } from "./tauri-call-service";

export * from "./call-service";

export function getCallService(): CallService {
  return import.meta.env.VITE_FAKE_SIP === "1" ? new FakeCallService() : new TauriCallService();
}
