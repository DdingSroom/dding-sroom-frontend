'use client';

import { useRouter } from 'next/navigation';

import { useGuardedPush } from '@components/common/navigation-guard/navigation-guard-provider';

const CommunityHeader = ({ title = '커뮤니티', showBackButton = true }) => {
  const router = useRouter();
  const push = useGuardedPush();

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      // router.back()은 내부적으로 window.history.back()을 호출하므로
      // NavigationGuardProvider의 popstate 가드가 자동으로 보호한다.
      router.back();
    } else {
      push('/community');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100">
      <div className="mx-auto max-w-4xl px-6 pt-8 pb-6 grid grid-cols-3 items-center">
        <div className="flex items-center h-9">
          {showBackButton && (
            <button
              onClick={handleBack}
              aria-label="뒤로가기"
              className="p-2 -ml-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors"
            >
              <img
                src="/static/icons/arrow_left_icon.svg"
                alt="뒤로가기"
                className="w-5 h-5"
              />
            </button>
          )}
        </div>

        <div className="text-center text-lg-minus font-semibold text-gray-900">
          {title}
        </div>
      </div>
    </header>
  );
};

export default CommunityHeader;
