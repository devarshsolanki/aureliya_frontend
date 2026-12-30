export const money = (n) =>
  "₹" + (n / 100).toLocaleString("en-IN", { maximumFractionDigits: 2 });
export function imageSrc(src) {
  if (src === "/ritual.png" || src === "/ritual.webp") return "/image_5.webp";
  return /^\/image_[1-9]\.png$/.test(src || "")
    ? src.replace(/\.png$/, ".webp")
    : src;
}
