// Jest stub: import.meta is not available under ts-jest's CommonJS output.
export const assetUrl = (p: string) => `/${p.replace(/^\//, "")}`;
