import { useQuery, type UseQueryReturnType } from "@tanstack/vue-query";
import type { MaybeRefOrGetter } from "vue";
import { getHealth, type HealthResponse } from "../services/backend";

export function useHealth(
  enabled: MaybeRefOrGetter<boolean> = true,
): UseQueryReturnType<HealthResponse, Error> {
  return useQuery({
    queryKey: ["health"],
    queryFn: ({ signal }) => getHealth(signal),
    enabled,
    retry: false,
    networkMode: "always",
  });
}
