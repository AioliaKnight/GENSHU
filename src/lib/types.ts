// Barrel facade for domain-modularized types under src/lib/types/*
// Keep this file as a re-export hub so existing imports ("@/lib/types", "../types") stay 100% compatible
// across TypeScript, Next.js Turbopack, and Node --experimental-strip-types.
export * from "./types/core";
export * from "./types/eastern";
export * from "./types/western";
export * from "./types/tarotRunes";
export * from "./types/synthesis";
