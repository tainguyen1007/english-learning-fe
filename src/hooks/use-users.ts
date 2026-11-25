import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constant/query-key.constant";
import { IUserParams } from "@/types/user";
import {
  createUserAsync,
  getUsersAsync,
  updateUserAsync,
  UpdateUserInput,
} from "@/services/user.api";

function useUsers(params: IUserParams) {
  return useQuery({
    queryKey: QUERY_KEYS.USERS.LIST(params),
    queryFn: async () => {
      const response = await getUsersAsync(params);
      return response.data;
    },
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}

function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUserAsync,

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USERS.ALL,
      });
    },
  });
}

function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserInput }) =>
      updateUserAsync(id, data),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USERS.ALL,
      });
    },
  });
}

export { useCreateUser, useUpdateUser, useUsers };
