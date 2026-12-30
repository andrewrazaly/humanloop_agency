export {};

declare global {
  interface Window {
    /** Set by the Google Analytics snippet in app/layout.tsx. */
    gtag?: (...args: unknown[]) => void;
  }
}
