import type { D1Database, RateLimit } from "@cloudflare/workers-types";

export type AppEnv = {
  Bindings: {
    str_mock_db: D1Database;
    API_KEY: string;
    ADMIN_API_KEY: string;
    ADMIN_USERNAME: string;
    ADMIN_PASSWORD: string;
    STR_ELIGIBILITY_RATE_LIMITER: RateLimit;
    STR_PROGRAM_DETAILS_RATE_LIMITER: RateLimit;
    STR_ADMIN_LOGIN_RATE_LIMITER: RateLimit;
    STR_DOCUMENT_ACCESS_RATE_LIMITER: RateLimit;
    BANTUANKU_WEBHOOK_URL: string;
    STR_WEBHOOK_SECRET: string;
    DOCUMENT_ACCESS_URL: string;
    DOCUMENT_ACCESS_SECRET: string;
  };
  Variables: {
    clientId: string;
  };
};
