export {};

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    gtagLoaded?: boolean;
    __gtagQueue?: Array<{ eventName: string; data: any }>;
    dataLayer?: any[];
  }
}
