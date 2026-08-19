import type { AccountConfig, CallEvent, CallService, CallState } from "./call-service";

type Listener = (e: CallEvent) => void;

export class FakeCallService implements CallService {
  private listeners = new Set<Listener>();
  private nextCallId = 1;

  private emit(state: CallState, extra: Partial<CallEvent> = {}): void {
    const event: CallEvent = { state, timestamp: Date.now(), ...extra };
    for (const listener of this.listeners) listener(event);
  }

  async register(_config: AccountConfig): Promise<void> {
    this.emit("registering");
    setTimeout(() => this.emit("registered"), 500);
  }

  async call(uri: string): Promise<void> {
    const callId = this.nextCallId++;
    this.emit("calling", { callId, remoteUri: uri });
    setTimeout(() => this.emit("ringing", { callId, remoteUri: uri }), 800);
    setTimeout(() => this.emit("connected", { callId, remoteUri: uri }), 1800);
  }

  async answer(callId: number): Promise<void> {
    this.emit("connected", { callId });
  }

  async hangup(callId: number): Promise<void> {
    this.emit("ended", { callId });
    setTimeout(() => this.emit("idle"), 300);
  }

  async mute(_on: boolean): Promise<void> {}

  async dtmf(_callId: number, _digits: string): Promise<void> {}

  onStateChange(handler: Listener): () => void {
    this.listeners.add(handler);
    return () => this.listeners.delete(handler);
  }
}
