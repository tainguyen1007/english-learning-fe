import { QUERY_KEYS } from "@/constant/query-key.constant";
import { getUserInfoAsync } from "@/services/user.api";
import { useQuery } from "@tanstack/react-query";

export function useMe() {
  return useQuery({
    queryKey: QUERY_KEYS.AUTH.ME,
    queryFn: async () => {
      const response = await getUserInfoAsync();
      return response.data.data;
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}
