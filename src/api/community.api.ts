import { api } from '@shared/api/api';
import { COMMUNITY_API_ENDPOINTS } from '@shared/api/endpoints';

import type { ApiSchemas } from '../types/api';

export type CommunityPostRequest = ApiSchemas['CommunityPostRequestDTO'];

export interface CommunitySearchParams {
  postId?: number;
  userId?: number;
  category?: number;
}

type CommunityListResponse =
  ApiSchemas['BaseResponseDTOListCommunityPostResponseDTO'];
type CommunityPostResponse =
  ApiSchemas['BaseResponseDTOCommunityPostResponseDTO'];
type CommunitySearchResponse = ApiSchemas['CommunityPostSearchResponse'];

// 전체 게시글 조회
export const getCommunityPosts = () =>
  api.get<CommunityListResponse>(COMMUNITY_API_ENDPOINTS.POSTS);

// 게시글 검색
export const searchCommunityPosts = (params: CommunitySearchParams = {}) =>
  api.get<CommunitySearchResponse>(COMMUNITY_API_ENDPOINTS.SEARCH, {
    params: {
      post_id: params.postId,
      user_id: params.userId,
      category: params.category,
    },
  });

// 내 게시글 조회
export const getMyCommunityPosts = () =>
  api.get<CommunityListResponse>(COMMUNITY_API_ENDPOINTS.MY_POSTS);

// 게시글 상세 조회
export const getCommunityPost = (postId: number) =>
  api.get<CommunityPostResponse>(COMMUNITY_API_ENDPOINTS.POST_BY_ID(postId));

// 게시글 작성
export const createCommunityPost = (data: CommunityPostRequest) =>
  api.post<CommunityPostResponse, CommunityPostRequest>(
    COMMUNITY_API_ENDPOINTS.POSTS,
    data,
  );

// 게시글 수정
export const updateCommunityPost = (data: CommunityPostRequest) =>
  api.put<CommunityPostResponse, CommunityPostRequest>(
    COMMUNITY_API_ENDPOINTS.POSTS,
    data,
  );

// 게시글 삭제
export const deleteCommunityPost = (data: CommunityPostRequest) =>
  api.delete<CommunityPostResponse>(COMMUNITY_API_ENDPOINTS.POSTS, { data });
