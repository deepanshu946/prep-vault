/** A new deploy replaces the hashed page files, so a tab opened before it can fail to fetch one of them. */
export const isStaleChunk = (e: unknown) => /dynamically imported module|Importing a module script failed|Failed to fetch dynamically/i.test(String((e as Error)?.message ?? e))
