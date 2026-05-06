const DEFAULT_OCI_BASE_URL = "http://84.8.217.17/api/mubeen";

function getRequiredEnv(name: string, fallback?: string) {
  const value = process.env[name] ?? fallback;

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function getOciConfig() {
  return {
    baseUrl: getRequiredEnv("OCI_BASE_URL", DEFAULT_OCI_BASE_URL).replace(/\/$/, ""),
    token: getRequiredEnv("OCI_API_TOKEN"),
  };
}

export async function ociFetch(path: string, init: RequestInit = {}) {
  const { baseUrl, token } = getOciConfig();
  const headers = new Headers(init.headers);

  headers.set("x-mubeen-token", token);

  return fetch(`${baseUrl}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
}

