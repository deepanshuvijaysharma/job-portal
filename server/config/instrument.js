// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node";
import { nodeProfilingIntegration } from "@sentry/profiling-node";
Sentry.init({
  dsn: "https://e83723a2be9b4562823f4b2c88b66546@o4511239897546752.ingest.us.sentry.io/4511239901544448",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  integrations: [nodeProfilingIntegration(), Sentry.mongooseIntegration()],
  sendDefaultPii: true,
  //   tracesSampleRate: 1.0,
});
