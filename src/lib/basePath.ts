const RAW_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";

export const BASE_PATH =
  RAW_BASE_PATH && RAW_BASE_PATH !== "/"
    ? RAW_BASE_PATH.replace(/\/+$/, "")
    : "";

/**
 * Prefixes a public asset path (e.g. "/images/hero-cinema.jpg") with Next.js basePath.
 * Required by `next/image` when `basePath` is configured in next.config.ts.
 */
export function withBasePath(path: string): string {
  if (!path) return BASE_PATH;
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (BASE_PATH && normalizedPath.startsWith(`${BASE_PATH}/`)) {
    return normalizedPath;
  }
  return `${BASE_PATH}${normalizedPath}`;
}
