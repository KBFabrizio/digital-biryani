export type Pattern = "bayer" | "noise" | "atkinson" | "floyd" | "lines";
export type Palette = "duotone" | "rgb";
export type Fit = "contain" | "cover";

export interface DitherVeilSettings {
  fit: Fit;
  pattern: Pattern;
  pixelSize: number;
  levels: number;
  palette: Palette;
  inkColor: string;
  paperColor: string;
  contrast: number;
  brightness: number;
  revealRadius: number;
  softness: number;
  linger: number;
  rimColor: string;
  rim: number;
  reverse: boolean;
  wander: boolean;
  clickBurst: boolean;
  /** Fades the reveal and its trail out when the pointer stops moving. */
  idleFade: boolean;
  /** How long the pointer has to stay still before the fade starts, in ms. */
  idleDelay: number;
  /** How long the fade takes, in seconds. */
  idleFadeTime: number;
}

export interface DitherVeil {
  set(settings: Partial<DitherVeilSettings>): void;
  setSrc(src: string): void;
  restartIntro(): void;
  destroy(): void;
}

export declare const DEFAULTS: DitherVeilSettings;

export declare function createDitherVeil(
  container: HTMLElement,
  options?: Partial<DitherVeilSettings> & { src?: string },
): DitherVeil;
