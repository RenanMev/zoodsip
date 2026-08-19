export type CallState =
  | "idle"
  | "registering"
  | "registered"
  | "calling"
  | "ringing"
  | "connected"
  | "held"
  | "ended";

export interface AccountConfig {
  username: string;
  password: string;
  domain: string;
  transport: "udp" | "tcp";
  port?: number;
}

export interface CallEvent {
  state: CallState;
  callId?: number;
  remoteUri?: string;
  timestamp: number;
}

export interface CallService {
  register(config: AccountConfig): Promise<void>;
  call(uri: string): Promise<void>;
  answer(callId: number): Promise<void>;
  hangup(callId: number): Promise<void>;
  mute(on: boolean): Promise<void>;
  dtmf(callId: number, digits: string): Promise<void>;
  onStateChange(handler: (e: CallEvent) => void): () => void;
}
