'use client';

import { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Maru, MaruSad } from 'public/static/icons';

import BasicModal from '@components/common/basic-modal';

import axiosInstance from '@api/instance';
import { reservation } from '@api/keys/reservation.key';
import { STUDYROOM_IMAGE_SRC } from '@constants/images';
import useReservationStore from '@stores/useReservationStore';
import useTokenStore from '@stores/useTokenStore';
import {
  CROWDING_REFETCH_INTERVAL_MS,
  getCrowdingStatus,
  parseCrowdingCount,
} from '@utils/crowding';

const AfterLoginBanner = () => {
  const [openReservationId, setOpenReservationId] = useState(null);
  const { accessToken } = useTokenStore();
  const [isCancelling, setIsCancelling] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { userReservations, setUserReservations, fetchAllReservedTimes } =
    useReservationStore();
  const {
    data: crowdingCount,
    isPending: isCrowdingPending,
    isError: isCrowdingError,
  } = useQuery({
    ...reservation.getCrowdingLevel(),
    refetchInterval: CROWDING_REFETCH_INTERVAL_MS,
    select: (res) => parseCrowdingCount(res?.message),
  });
  const { text: crowdingText, isUnavailable } = getCrowdingStatus({
    count: crowdingCount,
    isPending: isCrowdingPending,
    isError: isCrowdingError,
  });
  const CrowdingImage = isUnavailable ? MaruSad : Maru;

  const parseDate = (raw) => {
    if (!raw) {
      return null;
    }
    if (Array.isArray(raw)) {
      const [year, month, day, hour = 0, minute = 0] = raw;
      return new Date(year, month - 1, day, hour, minute);
    }
    return new Date(raw);
  };

  const formatDate = (input) => {
    const d = parseDate(input);
    return d ? `${d.getMonth() + 1}월 ${d.getDate()}일` : '--월 --일';
  };

  const formatTime = (input) => {
    const d = parseDate(input);
    if (!d) {
      return '--:--';
    }
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const fetchAllUserReservations = useCallback(async () => {
    if (!accessToken) {
      return;
    }
    try {
      const res = await axiosInstance.get('/api/reservations/me');
      const nowKST = new Date();

      const upcoming = res.data.reservations.filter((r) => {
        const endTime = parseDate(r.endTime);
        return r.status === 'RESERVED' && endTime > nowKST;
      });

      const sorted = upcoming.sort(
        (a, b) => parseDate(a.startTime) - parseDate(b.startTime),
      );
      setUserReservations(sorted);
    } catch (err) {
      console.error('예약 정보 조회 실패:', err);
    }
  }, [accessToken, setUserReservations]);

  useEffect(() => {
    fetchAllUserReservations();
  }, [accessToken, fetchAllUserReservations]);

  const cancelReservation = async (reservationId) => {
    if (isCancelling) {
      return;
    }

    setIsCancelling(true);
    try {
      const res = await axiosInstance.post('/api/reservations/cancel', {
        reservationId,
      });
      setSuccessMessage(res.data.message || '예약이 취소되었습니다.');
      setOpenReservationId(null);
      await fetchAllUserReservations();
      await fetchAllReservedTimes();
    } catch (err) {
      console.error('예약 취소 실패:', err);
      setOpenReservationId(null);
      setErrorMessage(
        err.response?.data?.message || '예약 취소에 실패했습니다.',
      );
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <div className="flex flex-row gap-2 sm:gap-3 w-full max-w-content">
      {/* 혼잡도 박스 */}
      <div className="relative flex bg-white rounded-2xl min-h-banner-card w-1/2 p-3 sm:p-6 flex-col justify-between shadow-sm border border-gray-50">
        <div className="flex flex-col gap-2 sm:gap-3">
          <div className="text-content-secondary text-xs sm:text-sm font-bold">
            오늘의 혼잡도
          </div>
          <div className="text-2xl sm:text-3xl md:text-4xl text-brand font-black whitespace-nowrap overflow-hidden">
            {crowdingText}
          </div>
        </div>
        <CrowdingImage
          alt="maru"
          className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 w-16 h-16 sm:w-24 sm:h-24 object-contain opacity-90"
        />
      </div>

      {/* 예약 내역 박스 */}
      <div className="flex flex-col bg-white rounded-2xl min-h-banner-card w-1/2 p-3 sm:p-6 shadow-sm border border-gray-50">
        <div className="font-bold text-base sm:text-lg md:text-xl mb-3 sm:mb-4 text-content whitespace-nowrap overflow-hidden">
          내가 예약한 방
        </div>

        {/* 예약 리스트 영역 */}
        <div className="flex flex-col gap-2 sm:gap-3 overflow-y-auto pr-1 sm:pr-2 flex-1 max-h-48">
          {!Array.isArray(userReservations) || userReservations.length === 0 ? (
            <div className="flex items-center justify-center h-full text-content-muted text-xs sm:text-sm">
              예약 내역이 없습니다.
            </div>
          ) : (
            userReservations.map((r) => (
              <div
                key={r.id}
                className="flex justify-between items-center p-2 sm:p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex flex-col gap-1 flex-1 min-w-0 mr-2 sm:mr-3 overflow-x-auto sm:overflow-x-visible xScrollHide">
                  <div className="text-xs text-content-secondary whitespace-nowrap sm:overflow-hidden sm:text-ellipsis">
                    {`스터디룸 ${r.roomName}`}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-content whitespace-nowrap sm:overflow-hidden sm:text-ellipsis">
                    {formatDate(r.startTime)} {formatTime(r.startTime)} ~{' '}
                    {formatTime(r.endTime)}
                  </div>
                </div>

                <button
                  className="flex-shrink-0 px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-medium text-brand hover:bg-brand hover:text-white rounded-md transition-colors whitespace-nowrap"
                  onClick={() => setOpenReservationId(r.id)}
                >
                  취소
                </button>

                <BasicModal
                  isOpen={openReservationId === r.id}
                  onClose={() => setOpenReservationId(null)}
                  className="max-w-modal"
                  actions={[
                    {
                      text: '돌아가기',
                      onClick: () => setOpenReservationId(null),
                      variant: 'ghost',
                    },
                    {
                      text: '예약 취소',
                      onClick: () => cancelReservation(r.id),
                      disabled: isCancelling,
                    },
                  ]}
                >
                  <div className="text-lg font-semibold text-left mb-6 text-content">
                    예약을 취소할까요?
                  </div>
                  <div className="flex items-center gap-4 bg-surface-card p-4 rounded-xl border border-gray-100">
                    <img
                      src={STUDYROOM_IMAGE_SRC}
                      alt="studyroom"
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex flex-col gap-1 text-sm">
                      <div className="font-semibold text-content">{`스터디룸 ${r.roomName}`}</div>
                      <div className="text-content-secondary">
                        {formatDate(r.startTime)}
                      </div>
                      <div className="text-content-secondary">
                        {formatTime(r.startTime)} ~ {formatTime(r.endTime)}
                      </div>
                    </div>
                  </div>
                </BasicModal>
              </div>
            ))
          )}
        </div>
      </div>

      <style jsx>{`
        .xScrollHide::-webkit-scrollbar {
          display: none;
        }
        .xScrollHide {
          -ms-overflow-style: none; /* IE/Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>

      <BasicModal
        isOpen={!!successMessage}
        onClose={() => setSuccessMessage('')}
        className="max-w-modal-sm"
        title="예약 취소"
        message={successMessage}
        actions={[{ text: '확인', onClick: () => setSuccessMessage('') }]}
      />
      <BasicModal
        isOpen={!!errorMessage}
        onClose={() => setErrorMessage('')}
        className="max-w-modal-sm"
        title="오류"
        message={errorMessage}
        actions={[{ text: '확인', onClick: () => setErrorMessage('') }]}
      />
    </div>
  );
};

export default AfterLoginBanner;
