import { invoke } from "@tauri-apps/api/core";
import type { AccountConfig, CallEvent, CallService } from "./call-service";

export class TauriCallService implements CallService {
  register(config: AccountConfig): Promise<void> {
    return invoke("register", { config });
  }

  call(uri: string): Promise<void> {
    return invoke("call", { uri });
  }

  answer(callId: number): Promise<void> {
    return invoke("answer", { callId });
  }

  hangup(callId: number): Promise<void> {
    return invoke("hangup", { callId });
  }

  mute(on: boolean): Promise<void> {
    return invoke("mute", { on });
  }

  dtmf(callId: number, digits: string): Promise<void> {
    return invoke("dtmf", { callId, digits });
  }

  onStateChange(_handler: (e: CallEvent) => void): () => void {
    throw new Error("not implemented");
  }
}
