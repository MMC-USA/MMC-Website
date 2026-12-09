export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset<T>(src: T): T {
  if (typeof src === "string" && src.startsWith("/") && !src.startsWith("//") && !src.startsWith(`${basePath}/`)) {
    return `${basePath}${src}` as T;
  }
  return src;
}
