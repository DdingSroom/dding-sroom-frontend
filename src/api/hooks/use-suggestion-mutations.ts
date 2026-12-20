import {
  type QueryClient,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { suggestion } from '@api/keys/suggestion.key';
import {
  createSuggestion,
  createSuggestionComment,
  deleteSuggestion,
  deleteSuggestionComment,
  deleteSuggestionImage,
  updateSuggestion,
  updateSuggestionComment,
  uploadSuggestionImage,
} from '@api/suggestion.api';

const invalidateSuggestions = (queryClient: QueryClient) =>
  queryClient.invalidateQueries({ queryKey: suggestion._def });

export const useCreateSuggestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSuggestion,
    retry: false,
    onSuccess: () => {
      void invalidateSuggestions(queryClient);
    },
  });
};

export const useUpdateSuggestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateSuggestion,
    retry: false,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: suggestion._def,
        refetchType: 'none',
      });
    },
  });
};

export const useDeleteSuggestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSuggestion,
    retry: false,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: suggestion._def,
        refetchType: 'none',
      });
    },
  });
};

export const useUploadSuggestionImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      request,
      imageFile,
    }: {
      request: Parameters<typeof uploadSuggestionImage>[0];
      imageFile: File;
    }) => uploadSuggestionImage(request, imageFile),
    retry: false,
    onSuccess: () => {
      void invalidateSuggestions(queryClient);
    },
  });
};

export const useDeleteSuggestionImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSuggestionImage,
    retry: false,
    onSuccess: () => {
      void invalidateSuggestions(queryClient);
    },
  });
};

export const useCreateSuggestionComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSuggestionComment,
    retry: false,
    onSuccess: (_, { suggest_post_id: suggestPostId }) => {
      void queryClient.invalidateQueries({
        queryKey: suggestion.getComments(suggestPostId).queryKey,
        refetchType: 'none',
      });
    },
  });
};

export const useUpdateSuggestionComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      data,
    }: {
      suggestPostId: number;
      data: Parameters<typeof updateSuggestionComment>[0];
    }) => updateSuggestionComment(data),
    retry: false,
    onSuccess: (_, { suggestPostId }) => {
      void queryClient.invalidateQueries({
        queryKey: suggestion.getComments(suggestPostId).queryKey,
        refetchType: 'none',
      });
    },
  });
};

export const useDeleteSuggestionComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId }: { suggestPostId: number; commentId: number }) =>
      deleteSuggestionComment(commentId),
    retry: false,
    onSuccess: (_, { suggestPostId }) => {
      void queryClient.invalidateQueries({
        queryKey: suggestion.getComments(suggestPostId).queryKey,
        refetchType: 'none',
      });
    },
  });
};
