import { Post } from "@/types";

export const MAX_POST_LENGTH = 3000;

export const POSTS_PAGE_SIZE = 10;
const MAX_POSTS_PAGE_SIZE = 100;

export const getRefreshLimit = (loadedCount: number) => {
  if (loadedCount < POSTS_PAGE_SIZE) return POSTS_PAGE_SIZE;
  if (loadedCount > MAX_POSTS_PAGE_SIZE) return MAX_POSTS_PAGE_SIZE;
  return loadedCount;
};

export const getWallDate = (post: Post) => post.repostedAt ?? post.createdAt;
