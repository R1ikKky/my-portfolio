const configuredUrl = process.env.SITE_URL?.trim();
const publicUrl = configuredUrl ? new URL(configuredUrl) : undefined;

if (
  publicUrl &&
  (!["https:", "http:"].includes(publicUrl.protocol) ||
    publicUrl.username ||
    publicUrl.password ||
    publicUrl.pathname !== "/" ||
    publicUrl.search ||
    publicUrl.hash)
) {
  throw new Error("SITE_URL must be an HTTP(S) origin, such as https://portfolio.example.com");
}

export const siteOrigin = publicUrl?.origin;

export function canonicalPath(path: string) {
  return siteOrigin ? { canonical: new URL(path, siteOrigin) } : undefined;
}
