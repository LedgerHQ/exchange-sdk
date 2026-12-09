export type Environment = "staging" | "preproduction" | "production";

export interface EnvironmentConfig {
  BUY_API_URL: string;
  SEGMENT_WRITE_KEY: string;
  /** Public consumer identifier used by Gravitee for staging Buy/Sell requests. */
  BUY_SELL_GRAVITEE_API_KEY?: string;
}

/**
 * Configure this public, non-secret identifier in the staging host before the
 * SDK is loaded. It is intentionally not committed with a real value.
 */
const buySellGraviteeApiKey = (
  globalThis as typeof globalThis & {
    NEXT_PUBLIC_BUY_SELL_GRAVITEE_API_KEY?: string;
  }
).NEXT_PUBLIC_BUY_SELL_GRAVITEE_API_KEY;

export const environmentConfig: Record<Environment, EnvironmentConfig> = {
  staging: {
    BUY_API_URL: "https://global.api.stg.ledger-test.com/buy",
    SEGMENT_WRITE_KEY: "1IEy9yPIYksh4yrYeKvYciLgXS9HJDbA",
    BUY_SELL_GRAVITEE_API_KEY: buySellGraviteeApiKey,
  },
  preproduction: {
    BUY_API_URL: "https://buy.api.live.ppr.ledger-test.com",
    SEGMENT_WRITE_KEY: "1IEy9yPIYksh4yrYeKvYciLgXS9HJDbA",
  },
  production: {
    BUY_API_URL: "https://buy.api.live.ledger.com",
    SEGMENT_WRITE_KEY: "AEwlp5SusSLvhC6J3SmNgCnScCxnffAt",
  },
};
