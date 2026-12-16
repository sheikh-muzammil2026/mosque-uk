import { cacheTag, cacheLife } from "next/cache";
import { API_BASE_URL, DEFAULT_MOSQUE_CONFIG } from "@/config/siteConfig";
import { normalizeMosqueConfig } from "@/lib/mosqueDisplayApi";

export const MOSQUE_CONFIG_CACHE_TAG = "mosque-config";

export async function getMosqueConfig() {
  "use cache";
  cacheTag(MOSQUE_CONFIG_CACHE_TAG);
  cacheLife("minutes");

  try {
    const res = await fetch(`${API_BASE_URL}/api/mosque-config`, {
      method: "GET",
      signal: AbortSignal.timeout(3500),
    });

    if (!res.ok) {
      return DEFAULT_MOSQUE_CONFIG;
    }

    const json = await res.json();
    if (!json || !json.data) {
      return DEFAULT_MOSQUE_CONFIG;
    }

    return normalizeMosqueConfig(json.data);
  } catch {
    return DEFAULT_MOSQUE_CONFIG;
  }
}
