export interface HeroWordmarkMetrics {
  adv: number[];
  cum: number[];
  total: number;
}

export interface HeroWordmarkState {
  ready: boolean;
  forming: boolean;
  els: HTMLElement[];
  baseX: number[];
  baseDocY: number[];
  metrics: HeroWordmarkMetrics;
  fontPx: number;
}

export const WORDMARK_WEIGHT = 750;
export const WORDMARK_STRETCH = 125;
export const DISPLAY_WEIGHT = 620;
export const DISPLAY_STRETCH = 118;

export const heroWordmark: HeroWordmarkState = {
  ready: false,
  forming: false,
  els: [],
  baseX: [],
  baseDocY: [],
  metrics: { adv: [], cum: [], total: 0 },
  fontPx: 100,
};
