import { create } from "zustand";
import { Post, PostChanges } from "@/types";

interface ProfilePostsStore {
  postwallId: string | null;
  posts: Post[];
  hasMore: boolean;
  hasLoaded: boolean;
  setPosts: (postwallId: string, posts: Post[], hasMore: boolean) => void;
  addOlderPosts: (posts: Post[], hasMore: boolean) => void;
  addPost: (post: Post) => void;
  updatePost: (postId: string, changes: PostChanges) => void;
  reset: () => void;
}

export const useProfilePostsStore = create<ProfilePostsStore>((set) => ({
  postwallId: null,
  posts: [],
  hasMore: false,
  hasLoaded: false,

  setPosts: (postwallId, posts, hasMore) =>
    set({ postwallId, posts, hasMore, hasLoaded: true }),
  addOlderPosts: (posts, hasMore) =>
    set((state) => ({ posts: [...state.posts, ...posts], hasMore })),
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  updatePost: (postId, changes) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId ? { ...post, ...changes } : post,
      ),
    })),
  reset: () =>
    set({ postwallId: null, posts: [], hasMore: false, hasLoaded: false }),
}));
