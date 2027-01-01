/** Random id. Not crypto.randomUUID(): browsers only offer that over https, and many homes use plain http. */
export const newId = (): string => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
