/** wawoff2 ships without types. Only the decompressor is used, for social preview images. */
declare module 'wawoff2' {
  /** Converts a WOFF2 font to TTF. */
  export function decompress(woff2: Uint8Array): Promise<Uint8Array>;
  const wawoff2: { decompress: typeof decompress };
  export default wawoff2;
}
