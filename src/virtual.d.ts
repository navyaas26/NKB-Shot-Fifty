declare module "virtual:image-sizes" {
  /** `/figma/<file>` → [width, height] */
  const sizes: Record<string, readonly [number, number]>;
  export default sizes;
}
