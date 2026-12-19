export type HealthResponse = { status: "ok" };

export async function getHealth(signal: AbortSignal): Promise<HealthResponse> {
  const response = await fetch("/api/health", { signal, cache: "no-store" });
  if (!response.ok || (await response.json())?.status !== "ok") {
    throw new Error("Backend unavailable");
  }
  return { status: "ok" };
}
