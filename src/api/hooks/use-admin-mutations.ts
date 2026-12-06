import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { RoomStatus, UserRole } from '@api/admin.api';
import { updateRoomStatus, updateUserRole } from '@api/admin.api';
import { admin } from '@api/keys/admin.key';

// invalidateQueries는 기다리지 않음: 재조회 완료 전에 컴포넌트의 onSuccess(알림 모달)가 바로 실행되도록 유지

export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, role }: { userId: number; role: UserRole }) =>
      updateUserRole(userId, role),
    onSuccess: (_data, { userId }) => {
      queryClient.invalidateQueries({
        queryKey: admin.admin.users.getAll().queryKey,
      });
      queryClient.invalidateQueries({
        queryKey: admin.admin.users.getById(userId).queryKey,
      });
    },
  });
};

export const useUpdateRoomStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      roomId,
      newStatus,
    }: {
      roomId: number;
      newStatus: RoomStatus;
    }) => updateRoomStatus(roomId, newStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: admin.admin.rooms._def,
      });
    },
  });
};
