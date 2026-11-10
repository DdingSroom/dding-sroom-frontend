'use client';

import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import BasicModal from '@components/common/basic-modal';
import FooterNav from '@components/common/FooterNav';
import Header from '@components/common/Header';
import PrivacyPolicyFooter from '@components/common/PrivacyPolicyFooter';

import { notification } from '@api/keys/notification.key';
import {
  incrementNotificationViewCount,
  markNotificationAsRead,
} from '@api/notification.api';

export default function NotificationList() {
  const queryClient = useQueryClient();

  // 전체 공지사항 조회
  const {
    data,
    isFetching: isLoading,
    error,
  } = useQuery({
    ...notification.getList(),
    retry: false,
  });
  const notifications = data?.error ? [] : (data?.data ?? []);

  // 공지사항 조회수 증가
  const { mutate: incrementViewCount } = useMutation({
    mutationFn: incrementNotificationViewCount,
    retry: false,
    onSuccess: (_, { notificationId }) => {
      queryClient.setQueryData(notification.getList().queryKey, (previous) =>
        previous?.data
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

  // 특정 공지사항 읽음 처리
  const { mutate: markAsRead } = useMutation({
    mutationFn: markNotificationAsRead,
    retry: false,
    onSuccess: (_, { notificationId }) => {
      queryClient.setQueryData(notification.getList().queryKey, (previous) =>
        previous?.data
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

  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  useEffect(() => {
    if (error) {
      console.error('공지사항 조회 실패:', error);
      setAlertMessage('공지사항을 불러오는데 실패했습니다.');
    } else if (data?.error) {
      setAlertMessage(data.error);
    }
  }, [data, error]);

  // 특정 공지사항 상세조회 (모달 오픈)
  const handleViewNotification = (notification) => {
    incrementViewCount(
      { notificationId: notification.id },
      {
        onSuccess: () => {
          setSelectedNotification({
            ...notification,
            viewCount: notification.viewCount + 1,
          });
          setShowDetailModal(true);
        },
        onError: (error) => {
          console.error('조회수 증가 실패:', error);
          setSelectedNotification(notification);
          setShowDetailModal(true);
        },
      },
    );

    markAsRead(
      { notificationId: notification.id },
      {
        onError: (error) => {
          console.error('읽음 처리 실패:', error);
        },
      },
    );
  };

  const formatDate = (dateValue) => {
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) {
      return '';
    }

    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  const truncateContent = (content, maxLength = 50) => {
    if (!content) {
      return '';
    }
    return content.length > maxLength
      ? content.substring(0, maxLength) + '...'
      : content;
  };

  function BottomSafeSpacer({ height = 64 }) {
    return (
      <div
        aria-hidden="true"
        style={{
          height: `calc(${height}px + env(safe-area-inset-bottom, 0px))`,
        }}
      />
    );
  }

  return (
    <>
      <div className="w-full">
        <Header />
      </div>

      <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-4 pb-20">
        <div className="max-w-4xl mx-auto w-full">
          <div className="py-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-brand rounded-2xl mb-4 shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-5 5v-5zM9 17H4l5 5v-5zM12 3v14"
                  />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                공지사항
              </h1>
              <p className="text-gray-600">
                중요한 소식과 업데이트를 확인하세요.
              </p>
            </div>

            <div className="space-y-6">
              {isLoading ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-4">
                    <div className="w-6 h-6 border-2 border-gray-300 border-t-primary rounded-full animate-spin"></div>
                  </div>
                  <p className="text-gray-500 font-medium">
                    공지사항을 불러오는 중...
                  </p>
                </div>
              ) : notifications.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-50 rounded-full mb-4">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    아직 공지사항이 없습니다
                  </h3>
                  <p className="text-gray-500">
                    새로운 공지사항이 등록되면 이곳에 표시됩니다
                  </p>
                </div>
              ) : (
                notifications.map((notification, index) => (
                  <UserNotificationCard
                    key={notification.id}
                    notification={notification}
                    onViewClick={handleViewNotification}
                    formatDate={formatDate}
                    truncateContent={truncateContent}
                    index={index}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <PrivacyPolicyFooter />
      <BottomSafeSpacer height={64} />
      <FooterNav />

      <BasicModal
        isOpen={!!alertMessage}
        onClose={() => setAlertMessage('')}
        className="max-w-modal-sm"
        title="알림"
        message={alertMessage}
        actions={[{ text: '확인', onClick: () => setAlertMessage('') }]}
      />

      {showDetailModal && selectedNotification && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full mx-4 max-h-modal-lg overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="sticky top-0 bg-brand px-6 py-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-white font-semibold">
                    공지사항 상세
                  </span>
                </div>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-200"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-8 overflow-y-auto max-h-modal-body">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 leading-tight mb-4">
                  {selectedNotification.title}
                </h2>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-brand/10 rounded-full">
                    <svg
                      className="w-4 h-4 text-brand"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <span className="text-gray-700 font-medium">관리자</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-500">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3a4 4 0 118 0v4m-4 9v2m0-6h.01M12 21a9 9 0 100-18 9 9 0 000 18z"
                      />
                    </svg>
                    <span>{selectedNotification.createdAt || '날짜'}</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-500">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                    <span>조회수 {selectedNotification.viewCount}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-6 border border-gray-200">
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-800 whitespace-pre-wrap break-words leading-relaxed text-base">
                    {selectedNotification.content}
                  </p>
                </div>
              </div>

              <div className="flex justify-center pt-8">
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="px-8 py-3 bg-brand text-white rounded-xl hover:bg-brand-hover font-semibold shadow-lg"
                >
                  확인
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function UserNotificationCard({
  notification,
  onViewClick,
  formatDate,
  truncateContent,
  index,
}) {
  return (
    <article
      className="group relative rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-lg overflow-hidden cursor-pointer"
      onClick={() => onViewClick(notification)}
    >
      <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100" />

      <div className="relative">
        <div className="h-1 bg-brand" />

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-brand text-white shadow-sm">
                <svg
                  className="w-3 h-3 mr-1.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                공지사항
              </span>
              {/** (AS-IS: 단순 최신 3개 공지, TO-BE: 읽지 않은 공지만 표시) TO-BE 적용 */}
              {/** TO-DO: 읽지 않은 공지만 표시 (NEW 라벨 x) */}
              {notification.isRead === false && (
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-bold rounded-full bg-red-400 text-white">
                  NEW
                </span>
              )}
            </div>

            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">
                {formatDate(notification.createdAt)}
              </div>
              <div className="flex items-center text-xs text-gray-400 gap-2">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <span>{notification.viewCount}</span>
              </div>
            </div>
          </div>

          <h3 className="font-bold text-lg text-gray-900 break-all mb-3 group-hover:text-brand">
            {notification.title}
          </h3>

          <p className="text-gray-600 break-words line-clamp-3 leading-relaxed mb-4">
            {truncateContent(notification.content, 120)}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center text-xs text-gray-500 gap-4">
              <span className="inline-flex items-center gap-1">
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                관리자
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-brand group-hover:text-brand-hover">
              자세히 보기
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
