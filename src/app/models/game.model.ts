export interface FighterProfile {
  id: string;
  name: string;
  title: string;
  style: string;
  hp: number;
  speed: string;
  power: string;
  specialMove: string;
  accentClass: string;
}

export interface ControlBinding {
  action: string;
  p1: string;
  p2: string;
}

export interface UnityInstance {
  SetFullscreen: (fullscreen: number) => void;
  SendMessage: (gameObject: string, methodName: string, value?: string | number) => void;
  Quit: () => Promise<void>;
}

declare global {
  interface Window {
    createUnityInstance?: (
      canvas: HTMLCanvasElement,
      config: Record<string, unknown>,
      onProgress?: (progress: number) => void
    ) => Promise<UnityInstance>;
  }
}
