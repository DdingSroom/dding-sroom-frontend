export const AUTH_API_ENDPOINTS = {
  LOGIN: '/login',
  SIGN_UP: '/user/sign-up',
  CODE_SEND: '/user/code-send',
  CODE_VERIFY: '/user/code-verify',
  REISSUE: '/reissue',
} as const;

export const COMMUNITY_API_ENDPOINTS = {
  POSTS: '/api/community-posts',
  SEARCH: '/api/community-posts/search',
  MY_POSTS: '/api/community-posts/me',
  POSTS_BY_USER: (userId: number) => `/api/community-posts/user/${userId}`,
  POST_BY_ID: (postId: number) => `/api/community-posts/${postId}`,
} as const;

export const NOTIFICATION_API_ENDPOINTS = {
  UPDATE: '/api/notification/update',
  VIEW: '/api/notification/view',
  READ: '/api/notification/read',
  CREATE: '/api/notification/create',
  BY_ID: (notificationId: number) => `/api/notification/${notificationId}`,
  RECENT_COUNT: '/api/notification/recent-count',
  LIST: '/api/notification/list',
  DELETE: (notificationId: number) =>
    `/api/notification/delete/${notificationId}`,
} as const;

export const SUGGESTION_API_ENDPOINTS = {
  SUGGESTIONS: '/api/suggestions',
  SUGGESTION_BY_ID: (suggestId: number) => `/api/suggestions/${suggestId}`,
  IMAGES: '/api/suggestions/images',
  IMAGE_BY_ID: (imageId: number) => `/api/suggestions/images/${imageId}`,
  COMMENTS: '/api/suggestions/comments',
  COMMENT_BY_ID: (commentId: number) =>
    `/api/suggestions/comments/${commentId}`,
} as const;

export const USER_API_ENDPOINTS = {
  CHANGE_USERNAME: '/user/change-username',
  VERIFY_EMAIL: '/user/verify-email',
  WITHDRAW: '/user/withdraw',
} as const;

export const COMMENT_API_ENDPOINTS = {
  COMMENTS: '/api/community-posts/comments',
  MY_COMMENTS: '/api/community-posts/comments/me',
  REPLIES_BY_COMMENT: (commentId: number) =>
    `/api/community-posts/comments/${commentId}/replies`,
  COMMENTS_BY_POST: (postId: number) =>
    `/api/community-posts/comments/post/${postId}`,
} as const;

export const RESERVATION_API_ENDPOINTS = {
  RESERVATIONS: '/api/reservations',
  CANCEL: '/api/reservations/cancel',
  MY_RESERVATIONS: '/api/reservations/me',
  ALL: '/api/reservations/all-reservation',
  CROWDING_LEVEL: '/api/reservations/crowding-level',
} as const;

export const ADMIN_API_ENDPOINTS = {
  USERS: '/admin/users',
  USER_BY_ID: (userId: number) => `/admin/users/${userId}`,
  USER_STATUS: (userId: number) => `/admin/users/${userId}/status`,
  USER_ROLE: (userId: number) => `/admin/users/${userId}/role`,
  RESERVATIONS: '/admin/reservations',
  RESERVATIONS_BY_USER: (userId: number) =>
    `/admin/reservations/user/${userId}`,
  RESERVATION_FORCE_CANCEL: (reservationId: number) =>
    `/admin/reservations/${reservationId}/force-cancel`,
  ROOMS: '/admin/rooms',
  ROOM_BY_ID: (roomId: number) => `/admin/rooms/${roomId}`,
  ROOM_STATUS: (roomId: number) => `/admin/rooms/${roomId}/status`,
} as const;
