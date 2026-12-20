import { registerOTel } from "@vercel/otel";

export function register() {
  registerOTel({
    serviceName: process.env.VERCEL_PROJECT_NAME || "mingli-studio",
    traceSampler: "always_on",
  });
}
