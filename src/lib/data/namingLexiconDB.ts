/**
 * Backward-compatible barrel for personal & company naming lexicons.
 * Split into `src/lib/data/naming/{personalNamingLexicon,companyNamingLexicon}.ts`
 * so individual naming workspaces only bundle their required lexicon.
 */
export * from "./naming/personalNamingLexicon";
export * from "./naming/companyNamingLexicon";
