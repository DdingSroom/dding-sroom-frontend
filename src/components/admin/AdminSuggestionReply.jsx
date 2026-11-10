'use client';

import React, { useState } from 'react';

import { useUnsavedChangesGuard } from '@components/common/navigation-guard/navigation-guard-provider';
import Textarea from '@components/common/textarea';

import { useCreateSuggestionComment } from '@api/hooks/use-suggestion-mutations';

function parseError(err) {
  return (
    err?.response?.data?.message ||
    err?.response?.data?.error ||
    (typeof err?.response?.data === 'string' ? err.response.data : '') ||
    err?.message ||
    '요청 처리 중 오류가 발생했습니다.'
  );
}

/**
 * props:
 *  - suggestion: { id, ... }
 *  - onUpdate: () => void   (등록 성공 후 목록/댓글 새로고침용)
 */
export default function AdminSuggestionReply({ suggestion, onUpdate }) {
  const [value, setValue] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { mutate: createSuggestionComment } = useCreateSuggestionComment();

  const isDirty = value.trim() !== '';
  const { markClean } = useUnsavedChangesGuard(isDirty);

  const submit = () => {
    setError('');
    if (!value.trim()) {
      setError('답변 내용을 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    createSuggestionComment(
      {
        suggest_post_id: Number(suggestion?.id),
        answer_content: value.trim(),
      },
      {
        onSuccess: () => {
          markClean();
          setValue('');
          if (typeof onUpdate === 'function') {
            onUpdate();
          }
        },
        onError: (e) => setError(parseError(e)),
        onSettled: () => setSubmitting(false),
      },
    );
  };

  return (
    <div className="mt-4">
      <h4 className="text-sm font-semibold mb-2">관리자 답변</h4>

      <Textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={4}
        placeholder="관리자 답변을 입력해 주세요."
        textareaSize="sm"
      />

      <div className="mt-2 flex items-center justify-between">
        {error ? (
          <span className="text-xs text-red-500">{error}</span>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={submit}
          disabled={submitting}
          className={`px-3 py-1.5 text-sm rounded text-white ${
            submitting ? 'bg-brand-disabled cursor-not-allowed' : 'bg-brand'
          }`}
        >
          {submitting ? '등록 중...' : '답변 등록'}
        </button>
      </div>
    </div>
  );
}
