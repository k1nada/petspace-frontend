import { create } from "zustand";
import { Post, PostChanges } from "@/types";

interface FeedStore {
  posts: Post[];
  hasMore: boolean;
  hasLoaded: boolean;
  setPosts: (posts: Post[], hasMore: boolean) => void;
  addOlderPosts: (posts: Post[], hasMore: boolean) => void;
  updatePost: (postId: string, changes: PostChanges) => void;
  reset: () => void;
}

export const useFeedStore = create<FeedStore>((set) => ({
  posts: [],
  hasMore: false,
  hasLoaded: false,

  setPosts: (posts, hasMore) => set({ posts, hasMore, hasLoaded: true }),
  addOlderPosts: (posts, hasMore) =>
    set((state) => ({ posts: [...state.posts, ...posts], hasMore })),
  updatePost: (postId, changes) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId ? { ...post, ...changes } : post,
      ),
    })),
  reset: () => set({ posts: [], hasMore: false, hasLoaded: false }),
}));
