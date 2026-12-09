import {
  type QueryClient,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  createCommunityPost,
  deleteCommunityPost,
  updateCommunityPost,
} from '@api/community.api';
import { community } from '@api/keys/community.key';

const invalidateCommunity = (queryClient: QueryClient) =>
  queryClient.invalidateQueries({
    queryKey: community._def,
    refetchType: 'none',
  });

export const useCreateCommunityPost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCommunityPost,
    retry: false,
    onSuccess: (response) => {
      if (!response.error) {
        void invalidateCommunity(queryClient);
      }
    },
  });
};

export const useUpdateCommunityPost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCommunityPost,
    retry: false,
    onSuccess: (response) => {
      if (!response.error) {
        void invalidateCommunity(queryClient);
      }
    },
  });
};

export const useDeleteCommunityPost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCommunityPost,
    retry: false,
    onSuccess: (response) => {
      if (!response.error) {
        void invalidateCommunity(queryClient);
      }
    },
  });
};
