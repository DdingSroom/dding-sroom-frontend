'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import FooterNav from '@components/common/FooterNav';
import { useUnsavedChangesGuard } from '@components/common/navigation-guard/navigation-guard-provider';
import Textarea from '@components/common/textarea';
import PrivacyPolicyFooter from '@components/common/PrivacyPolicyFooter';
import { Input } from '@components/common/input';

import axiosInstance from '@api/instance';
import { suggestion } from '@api/keys/suggestion.key';
import { createSuggestion as createSuggestionApi } from '@api/suggestion.api';

import useTokenStore from '../../stores/useTokenStore';
import Dropdown from '@components/common/dropdown';

import { categories, places } from '@constants/select-options';

const MAX_TITLE = 20;
const MAX_CONTENT = 3000;
const MAX_FILES = 5;
const MAX_TOTAL_SIZE = 30 * 1024 * 1024;

function BottomSafeSpacer({ height = 64 }) {
  return (
    <div
      aria-hidden="true"
      style={{ height: `calc(${height}px + env(safe-area-inset-bottom, 0px))` }}
    />
  );
}
const bytesToMB = (bytes) => (bytes / (1024 * 1024)).toFixed(1);

export default function SuggestPage() {
  // const router = useRouter();

  const queryClient = useQueryClient();
  const { userId } = useTokenStore();
  const [category, setCategory] = useState(categories[0].value);
  const [place, setPlace] = useState(places[0].value);
  const { mutate: createSuggestionMutation } = useMutation({
    mutationFn: createSuggestionApi,
    retry: false,
    onSuccess: async (data) => {
      console.log('응답 데이터: ', data); // (서버 수정 필요) 응답 데이터에 suggestionID가 없는채로 전송.
      const suggestionId = extractSuggestionId(data);
      if (files.length > 0) {
        await uploadAllImages(suggestionId);
      }
      await queryClient.invalidateQueries({
        queryKey: suggestion.getList._def,
      });
      setSuccessMsg('건의가 정상적으로 접수되었어요.');
      setTitle('');
      setContent('');
      setFiles([]);
      setUploadProgress({});
    },
    onError: (err, payload) => {
      console.error('[POST /api/suggestions] failed', {
        status: err?.response?.status,
        data: err?.response?.data,
        payload,
      });
      setErrorMsg(parseError(err));
    },
    onSettled: () => setSubmitting(false),
  });
  const { refetch: refetchSuggestions } = useQuery({
    ...suggestion.getList({ category, location: place }),
    enabled: false,
    retry: false,
  });
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [files, setFiles] = useState([]);
  const fileInputRef = useRef(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [uploadProgress, setUploadProgress] = useState({});

  const isDirty = title !== '' || content !== '' || files.length > 0;
  useUnsavedChangesGuard(isDirty);

  const titleCount = title.length;

  const totalSize = useMemo(
    () => files.reduce((acc, f) => acc + f.size, 0),
    [files],
  );
  const totalSizeMB = `${bytesToMB(totalSize)}MB`;

  const overTitle = titleCount > MAX_TITLE;
  const overFiles = files.length > MAX_FILES;
  const overTotal = totalSize > MAX_TOTAL_SIZE;
  const hasError = overTitle || overFiles || overTotal;

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files || []);
    const merged = [...files, ...selected];
    const deduped = merged.filter(
      (f, idx, arr) =>
        idx === arr.findIndex((x) => x.name === f.name && x.size === f.size),
    );
    setFiles(deduped.slice(0, MAX_FILES));
  };

  const removeFile = (name, size) => {
    setFiles((prev) =>
      prev.filter((f) => !(f.name === name && f.size === size)),
    );
    setUploadProgress((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const pickFiles = () => fileInputRef.current?.click();

  const parseError = (err) =>
    err?.response?.data?.message ||
    err?.response?.data?.error ||
    (typeof err?.response?.data === 'string' ? err.response.data : '') ||
    (err?.response?.data ? JSON.stringify(err.response.data) : '') ||
    err?.message ||
    '요청 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';

  const extractSuggestionId = (data) =>
    data?.suggest_post_id ??
    data?.suggest_id ??
    data?.id ??
    data?.data?.id ??
    null;

  async function fetchLatestSuggestionId() {
    try {
      const res = await refetchSuggestions({ throwOnError: true });
      console.log(res);
      const list = Array.isArray(res?.data?.suggestions)
        ? res.data.suggestions
        : Array.isArray(res?.data)
          ? res.data
          : [];
      if (list.length === 0) {
        return null;
      }

      const normalized = list.map((raw) => ({
        id: raw?.id ?? raw?.suggest_id ?? raw?.suggestionId ?? null,
        createdAt: raw?.createdAt ?? raw?.created_at ?? raw?.created_date ?? [],
      }));

      const toTs = (arr) => {
        if (Array.isArray(arr)) {
          const [y, mo, d, h = 0, m = 0, s = 0] = arr;
          return new Date(y, (mo || 1) - 1, d || 1, h, m, s).getTime();
        }
        const t = Date.parse(arr);
        return Number.isFinite(t) ? t : 0;
      };

      normalized.sort((a, b) => toTs(b.createdAt) - toTs(a.createdAt));
      return normalized[0]?.id ?? null;
    } catch (err) {
      console.warn(
        '[GET /api/suggestions] 최신 ID 조회 실패',
        err?.response?.data || err?.message,
      );
      return null;
    }
  }

  async function uploadSingleImage(suggestionId, file) {
    if (!file) {
      return null;
    }

    const attempts = [
      (id) => {
        const fd = new FormData();
        fd.append(
          'request',
          new Blob([JSON.stringify(id ? { suggest_post_id: id } : {})], {
            type: 'application/json',
          }),
        );
        fd.append('image_file', file, file.name);
        return fd;
      },
      (id) => {
        const fd = new FormData();
        fd.append(
          'request',
          new Blob([JSON.stringify(id ? { suggest_id: id } : {})], {
            type: 'application/json',
          }),
        );
        fd.append('image_file', file, file.name);
        return fd;
      },
      (id) => {
        const fd = new FormData();
        if (id) {
          fd.append('suggest_post_id', id);
        }
        fd.append('image_file', file, file.name);
        return fd;
      },
      (id) => {
        const fd = new FormData();
        if (id) {
          fd.append('suggest_id', id);
        }
        fd.append('image_file', file, file.name);
        return fd;
      },
      (id) => {
        const fd = new FormData();
        fd.append(
          'request',
          new Blob([JSON.stringify(id ? { suggest_post_id: id } : {})], {
            type: 'application/json',
          }),
        );
        fd.append('imageFile', file, file.name);
        return fd;
      },
      (id) => {
        const fd = new FormData();
        if (id) {
          fd.append('suggest_post_id', id);
        }
        fd.append('imageFile', file, file.name);
        return fd;
      },
    ];

    let lastErr;
    for (let i = 0; i < attempts.length; i++) {
      try {
        const fd = attempts[i](suggestionId);
        const res = await axiosInstance.post('/api/suggestions/images', fd, {
          onUploadProgress: (evt) => {
            if (!evt.total) {
              return;
            }
            const percent = Math.round((evt.loaded * 100) / evt.total);
            setUploadProgress((prev) => ({ ...prev, [file.name]: percent }));
          },
        });
        return res?.data;
      } catch (err) {
        lastErr = err;
        const status = err?.response?.status;
        const data = err?.response?.data;
        console.warn(`[POST /api/suggestions/images] attempt ${i + 1} failed`, {
          status,
          data,
        });
        if (status && status >= 500) {
          break;
        }
      }
    }
    throw lastErr;
  }

  async function uploadAllImages(suggestionId) {
    let suggestion_id = suggestionId;
    if (!suggestion_id) {
      suggestion_id = await fetchLatestSuggestionId();
      if (!suggestion_id) {
        console.info(
          '[SuggestPage] suggestionId를 끝내 찾지 못했습니다. ID 없이 업로드를 시도합니다.',
        );
      }
    }

    const targets = files.slice(0, MAX_FILES);
    const results = [];
    for (const f of targets) {
      const data = await uploadSingleImage(suggestion_id, f);
      results.push({ file: f.name, data });
    }
    return results;
  }

  const submit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (hasError) {
      return;
    }
    if (!title.trim()) {
      return setErrorMsg('제목을 입력해 주세요.');
    }
    if (!content.trim()) {
      return setErrorMsg('내용을 입력해 주세요.');
    }

    setSubmitting(true);
    createSuggestionMutation({
      suggest_title: title.trim(),
      suggest_content: content.trim(),
      category: String(category).trim(),
      location: place,
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="sticky top-0 z-header bg-white/90 backdrop-blur border-b border-line">
        <div className="px-5 py-4">
          <h1 className="text-2xl font-semibold text-content">건의/신고</h1>
        </div>

        {/* Tabs */}
        <nav className="px-5">
          <div className="flex space-x-8 border-b border-line">
            <span className="relative py-3 text-base text-brand">
              건의/신고
              <span className="absolute left-0 bottom-tab-indicator h-tab-indicator w-full rounded-full bg-brand" />
            </span>

            <Link
              href="/suggest/history"
              className="relative py-3 text-base text-content-muted hover:text-brand"
            >
              건의/신고내역
            </Link>
          </div>
        </nav>
      </header>

      {/* Form Body */}
      <main className="px-5 pt-4 bg-surface-suggest flex-1">
        <form onSubmit={submit} className="space-y-5 pb-8">
          {/* 분류 */}
          <section className="rounded-xl bg-white border border-line">
            <label className="block px-4 pt-4 pb-2 text-md font-semibold text-content">
              건의/신고 분류
            </label>
            <div className="px-4 pb-4">
              <div className="relative">
                <Dropdown
                  options={categories}
                  value={category}
                  onChange={(value) => setCategory(value)}
                  placeholder="신고 카테고리"
                />
              </div>
            </div>
          </section>

          {/* 장소 */}
          <section className="rounded-xl bg-white border border-line">
            <label className="block px-4 pt-4 pb-2 text-md font-semibold text-content">
              건의/신고 장소
            </label>
            <div className="px-4 pb-4">
              <div className="relative">
                <Dropdown
                  options={places}
                  value={place}
                  onChange={(value) => setPlace(value)}
                  placeholder="건의/신고 장소를 선택해주세요"
                />
              </div>
            </div>
          </section>

          {/* 제목 */}
          <section className="rounded-xl bg-white border border-line">
            <label className="block px-4 pt-4 pb-2 text-md font-semibold text-content">
              건의/신고 제목
            </label>
            <div className="px-4 pb-2">
              <div className="relative">
                <Input
                  value={title}
                  onChange={(value) => setTitle(value)}
                  placeholder="제목을 입력해 주세요(20자 이내)"
                  maxLength={20}
                >
                  <span
                    className={`text-sm ${overTitle ? 'text-red-500' : 'text-content-muted'}`}
                  >
                    {titleCount}/{MAX_TITLE}
                  </span>
                </Input>
              </div>
            </div>
          </section>

          {/* 내용 */}
          <section className="rounded-xl bg-white border border-line">
            <label className="block px-4 pt-4 pb-2 text-md font-semibold text-content">
              건의/신고 내용
            </label>
            <div className="px-4 pb-2">
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="내용을 보내주시면 문의확인에 도움이 됩니다."
                rows={10}
                maxLength={MAX_CONTENT}
                resize="y"
              />
            </div>
          </section>

          {/* 이미지 첨부 */}
          <section className="rounded-xl bg-white border border-line">
            <button
              type="button"
              onClick={pickFiles}
              className="flex w-full items-center justify-between gap-3 px-4 py-3"
            >
              <span className="text-md font-medium text-content">
                + 이미지 첨부
              </span>
              <span className="text-content-muted">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="inline-block align-[-2px]"
                >
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="#9b9998"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />

            {files.length > 0 && (
              <ul className="px-4 pb-3 space-y-2">
                {files.slice(0, MAX_FILES).map((f) => (
                  <li
                    key={`${f.name}-${f.size}`}
                    className="flex items-center justify-between rounded-lg border bg-surface-subtle px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-md">
                        {f.name}
                        {uploadProgress[f.name] != null && (
                          <span className="ml-2 text-xs text-content-muted">
                            {uploadProgress[f.name]}%
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-content-muted">
                        {bytesToMB(f.size)}MB
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(f.name, f.size)}
                      aria-label="파일 제거"
                      className="shrink-0 p-1"
                      disabled={submitting && uploadProgress[f.name] > 0}
                      title={
                        submitting && uploadProgress[f.name] > 0
                          ? '업로드 중에는 삭제할 수 없습니다'
                          : '삭제'
                      }
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M15 9l-6 6M9 9l6 6"
                          stroke="#9b9998"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="px-4 pb-3 text-sm text-content-muted">
              첨부파일은 최대 5개, 30MB까지 등록 가능합니다.
            </div>
            <div className="flex items-center justify-end border-t px-4 py-2 text-sm">
              <span
                className={`${overTotal ? 'text-red-500' : 'text-content-muted'}`}
              >
                {totalSizeMB}/30MB
              </span>
            </div>
          </section>

          {/* 제출 */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={hasError || submitting}
              className={`w-full rounded-xl py-4 text-base font-semibold text-white shadow-sm transition active:scale-press ${
                hasError || submitting
                  ? 'bg-brand-disabled cursor-not-allowed'
                  : 'bg-brand'
              }`}
            >
              {submitting ? '전송 중...' : '건의/신고하기'}
            </button>

            {errorMsg && (
              <p className="mt-2 text-center text-sm text-red-500" role="alert">
                {errorMsg}
              </p>
            )}
            {successMsg && (
              <p className="mt-2 text-center text-sm text-green-600">
                {successMsg}
              </p>
            )}

            {hasError && !errorMsg && (
              <p className="mt-2 text-center text-sm text-red-500">
                {overTitle && '제목은 20자 이내여야 합니다. '}
                {overFiles && '파일은 최대 5개까지 등록 가능합니다. '}
                {overTotal && '총 용량은 30MB를 초과할 수 없습니다.'}
              </p>
            )}
          </div>
        </form>
      </main>

      <PrivacyPolicyFooter />
      <BottomSafeSpacer height={64} />
      <FooterNav active="suggest" />
    </div>
  );
}
