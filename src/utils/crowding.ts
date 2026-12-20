export const parseCrowdingCount = (message: unknown): number | null => {
  if (typeof message !== 'string' || !/^\d+$/.test(message)) {
    return null;
  }
  return Number(message);
};

export const getCrowdingText = (count: number | null): string =>
  count === null ? '확인 불가' : `이용 중 ${count}곳`;

export const CROWDING_REFETCH_INTERVAL_MS = 60 * 1000;

export const getCrowdingStatus = ({
  count,
  isPending,
  isError,
}: {
  count: number | null;
  isPending: boolean;
  isError: boolean;
}): { text: string; isUnavailable: boolean } => {
  if (isPending) {
    return { text: '확인 중', isUnavailable: false };
  }

  const resolvedCount = isError ? null : count;
  return {
    text: getCrowdingText(resolvedCount),
    isUnavailable: resolvedCount === null,
  };
};
