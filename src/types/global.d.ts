declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    Gumroad?: {
      openOverlay: (url: string) => void;
    };
    dataLayer?: any[];
  }
}

export {};