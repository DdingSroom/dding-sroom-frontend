import { useMutation, useQueryClient } from '@tanstack/react-query';

import { notification } from '@api/keys/notification.key';
import type { getNotifications } from '@api/notification.api';
import {
  createNotification,
  deleteNotification,
  incrementNotificationViewCount,
  markNotificationAsRead,
  updateNotification,
} from '@api/notification.api';

type NotificationList = Awaited<ReturnType<typeof getNotifications>>;

export const useCreateNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNotification,
    retry: false,
    onSuccess: async (response) => {
      if (!response.error) {
        if (!response.error) {
          await queryClient.invalidateQueries({ queryKey: notification._def });
        }
      }
    },
  });
};

export const useUpdateNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateNotification,
    retry: false,
    onSuccess: async (response) => {
      if (!response.error) {
        if (!response.error) {
          await queryClient.invalidateQueries({ queryKey: notification._def });
        }
      }
    },
  });
};

export const useDeleteNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteNotification,
    retry: false,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: notification._def });
    },
  });
};

export const useIncrementNotificationViewCount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: incrementNotificationViewCount,
    retry: false,
    onSuccess: (_, { notificationId }) => {
      queryClient.setQueryData<NotificationList>(
        notification.getList().queryKey,
        (previous) =>
          previous && Array.isArray(previous.data)
            ? {
                ...previous,
                data: previous.data.map((item) =>
                  item.id === notificationId
                    ? { ...item, viewCount: item.viewCount + 1 }
                    : item,
                ),
              }
            : previous,
      );
    },
  });
};

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: markNotificationAsRead,
    retry: false,
    onSuccess: (_, { notificationId }) => {
      queryClient.setQueryData<NotificationList>(
        notification.getList().queryKey,
        (previous) =>
          previous && Array.isArray(previous.data)
            ? {
                ...previous,
                data: previous.data.map((item) =>
                  item.id === notificationId ? { ...item, isRead: true } : item,
                ),
              }
            : previous,
      );
    },
  });
};
