import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadUserAvatarAsync } from "@/services/user.api";
import { preloadImage } from "@/helpers/preload-image";
import { IImage, IUser } from "@/types/user";
import { QUERY_KEYS } from "@/constant/query-key.constant";

export const useUploadAvatar = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadUserAvatarAsync,

    onSuccess: async (result) => {
      const avatar = result.data.data.avatar as IImage;

      await preloadImage(avatar.url).catch(() => {});
      queryClient.setQueryData<IUser>(QUERY_KEYS.AUTH.ME, (oldUser) => {
        if (!oldUser) return oldUser;

        return {
          ...oldUser,
          avatar,
        };
      });
    },
  });
};
